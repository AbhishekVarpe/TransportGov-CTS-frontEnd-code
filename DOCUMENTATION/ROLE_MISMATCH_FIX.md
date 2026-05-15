# Role Mismatch Error - FIX GUIDE

## Problem
When trying to sign up as citizen, getting error:
```
Role mismatch or Role validation error
```

## Root Cause
The issue is on the **BACKEND** side:
1. ❌ Frontend is NOT sending a role field (correct behavior)
2. ❌ Backend is expecting or requiring a role field (incorrect)
3. ❌ Or backend service is not setting the default role to `CITIZEN_PASSENGER`

## Solution - Backend Changes Required

### Step 1: Fix CitizenCreateRequest DTO
**File:** `src/main/java/com/cts/transport_gov/authentication_service/dto/CitizenCreateRequest.java`

```java
package com.cts.transport_gov.authentication_service.dto;

import java.time.LocalDate;
import com.cts.transport_gov.authentication_service.enums.CitizenStatus;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class CitizenCreateRequest {
    private String name;
    private LocalDate dob;
    private String gender;
    private String address;
    private String phone;
    private String password;
    private String email;
    private CitizenStatus status;
    // ✅ IMPORTANT: NO role field here
    // Role will be set automatically to CITIZEN_PASSENGER by the service
}
```

### Step 2: Fix CitizenService.save() Method
**File:** `src/main/java/com/cts/transport_gov/authentication_service/service/CitizenService.java`

Key changes in the `save()` method:

```java
@Override
public CitizenResponse save(CitizenCreateRequest requestDto) {
    log.info("Saving new citizen with email: {}", requestDto.getEmail());
    
    // Check for duplicates
    citizenRepository.findByPhone(requestDto.getPhone())
        .ifPresent(c -> {
            throw new AuthenticationException("Phone already exists");
        });

    // Map request to entity
    Citizen citizen = mapper.map(requestDto, Citizen.class);
    citizen.setPhone(requestDto.getPhone());
    citizen.setEmail(requestDto.getEmail());

    // ✅ IMPORTANT: Encrypt password
    citizen.setPassword(passwordEncoder.encode(requestDto.getPassword()));

    // ✅ IMPORTANT: Set role to CITIZEN_PASSENGER (NOT from request)
    citizen.setRole(UserRole.CITIZEN_PASSENGER);  // ← Key line!
    
    log.info("Citizen role set to CITIZEN_PASSENGER");

    Citizen savedCitizen = citizenRepository.save(citizen);
    return mapper.map(savedCitizen, CitizenResponse.class);
}
```

### Step 3: Verify CitizenService.addCitizen() Method

```java
@Override
public CitizenResponse addCitizen(CitizenCreateRequest request) {
    log.info("Registering new citizen with phone: {}", request.getPhone());

    // Check duplicates
    citizenRepository.findByPhone(request.getPhone()).ifPresent(c -> {
        throw new UserAlreadyExistsExcetions("Phone " + request.getPhone() + " already exists");
    });

    // Map and save
    Citizen citizen = mapper.map(request, Citizen.class);
    // ✅ Set role here too
    citizen.setRole(UserRole.CITIZEN_PASSENGER);
    
    Citizen savedCitizen = citizenRepository.save(citizen);
    return mapper.map(savedCitizen, CitizenResponse.class);
}
```

## Frontend - Already Correct ✅

The CitizenSignUp form **does NOT** send a role field:

```jsx
const citizenData = {
  name: formData.name,
  email: formData.email,
  phone: formData.phone,
  password: formData.password,
  dob: formData.dob,
  gender: formData.gender,
  address: formData.address,
  status: 'ACTIVE'
  // ✅ NO role field - correct!
};

await api.post('/auth/citizen/signup', citizenData);
```

## Backend vs Frontend Comparison

### ❌ WRONG (Frontend sending role - don't do this)
```javascript
const citizenData = {
  name: "xyz",
  email: "xyz@gmail.com",
  role: "CITIZEN_PASSENGER",  // ❌ WRONG
  ...
};
```

### ✅ CORRECT (Frontend NOT sending role - current implementation)
```javascript
const citizenData = {
  name: "xyz",
  email: "xyz@gmail.com",
  // ✅ No role field
  ...
};
```

## Testing After Fix

### Using Postman:
```
POST http://localhost:8081/auth/citizen/signup
Content-Type: application/json

{
  "name": "xyz",
  "email": "xyz@gmail.com",
  "phone": "4040404040",
  "password": "123213Abhi@",
  "dob": "2000-01-15",
  "gender": "MALE",
  "address": "123 Main St, City",
  "status": "ACTIVE"
}
```

### Expected Response (201 Created):
```json
{
  "citizenId": 402,
  "name": "xyz",
  "email": "xyz@gmail.com",
  "phone": "4040404040",
  "dob": "2000-01-15",
  "gender": "MALE",
  "address": "123 Main St, City",
  "status": "ACTIVE"
}
```

## Files to Update in Backend

1. **CitizenCreateRequest.java**
   - Remove any role field
   - See: `docs/CitizenCreateRequest.java`

2. **CitizenService.java**
   - Update `save()` method to set `citizen.setRole(UserRole.CITIZEN_PASSENGER)`
   - Update `addCitizen()` method to set role
   - See: `docs/CitizenService_Fixed.java`

3. **AuthController.java** (Already updated)
   - Already correctly handles role in service layer

## Common Mistakes

### ❌ Mistake 1: Role field in DTO
```java
@Data
public class CitizenCreateRequest {
    private String role;  // ❌ WRONG - should not be here
    ...
}
```

### ❌ Mistake 2: Trying to read role from request
```java
citizen.setRole(UserRole.valueOf(requestDto.getRole()));  // ❌ WRONG
```

### ❌ Mistake 3: Not setting role at all
```java
Citizen citizen = mapper.map(requestDto, Citizen.class);
// ❌ WRONG - role will be null or have wrong value
citizenRepository.save(citizen);
```

### ✅ Correct Way
```java
Citizen citizen = mapper.map(requestDto, Citizen.class);
citizen.setRole(UserRole.CITIZEN_PASSENGER);  // ✅ CORRECT
citizenRepository.save(citizen);
```

## Summary

| Component | Current Status | Required Change |
|-----------|---|---|
| Frontend CitizenSignUp | ✅ Correct | None - role field not sent |
| Frontend Form Validation | ✅ Correct | None |
| Backend CitizenCreateRequest DTO | ❌ May have role field | Remove role field |
| Backend CitizenService.save() | ❌ May not set role | Add: `citizen.setRole(UserRole.CITIZEN_PASSENGER)` |
| Backend CitizenService.addCitizen() | ❌ May not set role | Add: `citizen.setRole(UserRole.CITIZEN_PASSENGER)` |
| Backend AuthController | ✅ Correct | None |
| CORS Configuration | ✅ Added | None |

## Quick Fix Checklist

- [ ] Remove role field from CitizenCreateRequest DTO
- [ ] Add `citizen.setRole(UserRole.CITIZEN_PASSENGER)` to save() method
- [ ] Add `citizen.setRole(UserRole.CITIZEN_PASSENGER)` to addCitizen() method
- [ ] Recompile backend
- [ ] Restart backend
- [ ] Test signup in Postman
- [ ] Test signup in frontend
- [ ] Verify citizen created with CITIZEN_PASSENGER role in database
