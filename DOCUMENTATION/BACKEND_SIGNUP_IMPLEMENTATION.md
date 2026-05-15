# Backend Signup Endpoint - Quick Implementation

**Issue**: Frontend getting 400 error on `/auth/signup`

**Root Cause**: Backend endpoint likely not properly implemented or not returning correct format

---

## 🎯 What Backend Must Do

### 1. Endpoint URL
```
POST /auth/signup
```

### 2. Accept This Exact Request Body
```json
{
  "name": "sai",
  "email": "sai@test.com",
  "phone": "1212121212",
  "password": "123213Abhi@",
  "role": "PROGRAM_MANAGER"
}
```

### 3. Return This Exact Response (201 Created)
```json
{
  "status": 201,
  "data": {
    "userId": 1,
    "name": "sai",
    "email": "sai@test.com",
    "phone": "1212121212",
    "role": "PROGRAM_MANAGER",
    "status": "PENDING"
  },
  "message": "User registered successfully"
}
```

---

## 🔧 Java Implementation Example

### 1. UserCreateRequest DTO
```java
package com.cts.transport_gov.authentication_service.dto;

import com.cts.transport_gov.authentication_service.enums.UserRole;
import lombok.Data;

@Data
public class UserCreateRequest {
    private String name;
    private String email;
    private String phone;
    private String password;
    private UserRole role;
}
```

### 2. UserResponse DTO
```java
package com.cts.transport_gov.authentication_service.dto;

import com.cts.transport_gov.authentication_service.enums.UserRole;
import com.cts.transport_gov.authentication_service.enums.UserStatus;
import lombok.Data;

@Data
public class UserResponse {
    private Long userId;
    private String name;
    private String email;
    private String phone;
    private UserRole role;
    private UserStatus status;
}
```

### 3. Controller Endpoint
```java
package com.cts.transport_gov.authentication_service.controller;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import com.cts.transport_gov.authentication_service.dto.UserCreateRequest;
import com.cts.transport_gov.authentication_service.dto.UserResponse;
import com.cts.transport_gov.authentication_service.service.IUserService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

@RestController
@RequestMapping("/auth")
@RequiredArgsConstructor
@Slf4j
public class AuthController {
    
    private final IUserService userService;
    
    @PostMapping("/signup")
    public ResponseEntity<UserResponse> signup(@RequestBody UserCreateRequest request) {
        log.info("Signup request received for email: {}", request.getEmail());
        
        try {
            // This should create user with PENDING status
            UserResponse response = userService.createUserWithPendingStatus(request);
            
            log.info("User created successfully: {}", request.getEmail());
            return ResponseEntity.status(HttpStatus.CREATED).body(response);
            
        } catch (Exception e) {
            log.error("Signup failed: {}", e.getMessage());
            throw new RuntimeException(e.getMessage());
        }
    }
}
```

### 4. Service Method
```java
package com.cts.transport_gov.authentication_service.service;

import org.springframework.stereotype.Service;
import com.cts.transport_gov.authentication_service.dto.UserCreateRequest;
import com.cts.transport_gov.authentication_service.dto.UserResponse;
import com.cts.transport_gov.authentication_service.enums.UserStatus;
import com.cts.transport_gov.authentication_service.model.User;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

@Service
@RequiredArgsConstructor
@Slf4j
public class UserService implements IUserService {
    
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    
    @Override
    public UserResponse createUserWithPendingStatus(UserCreateRequest request) {
        // Check if email already exists
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException("Email already exists");
        }
        
        // Check if phone already exists
        if (userRepository.existsByPhone(request.getPhone())) {
            throw new RuntimeException("Phone number already exists");
        }
        
        // Create new user
        User user = User.builder()
            .name(request.getName())
            .email(request.getEmail())
            .phone(request.getPhone())
            .password(passwordEncoder.encode(request.getPassword()))
            .role(request.getRole())
            .status(UserStatus.PENDING)  // IMPORTANT: Set to PENDING
            .build();
        
        // Save to database
        User savedUser = userRepository.save(user);
        
        // Convert to response
        return mapToResponse(savedUser);
    }
    
    private UserResponse mapToResponse(User user) {
        UserResponse response = new UserResponse();
        response.setUserId(user.getUserId());
        response.setName(user.getName());
        response.setEmail(user.getEmail());
        response.setPhone(user.getPhone());
        response.setRole(user.getRole());
        response.setStatus(user.getStatus());
        return response;
    }
}
```

---

## ✅ Validation Rules

### Name Validation
- ✅ Required
- ✅ 2-50 characters
- ✅ No special characters (optional)

### Email Validation
- ✅ Required
- ✅ Valid email format
- ✅ Must be unique
- ✅ Test case: "sai@test.com" ✅

### Phone Validation
- ✅ Required
- ✅ Exactly 10 digits
- ✅ Must be unique
- ✅ Test case: "1212121212" = 10 digits ✅

### Password Validation
- ✅ Required
- ✅ Minimum 8 characters
- ✅ At least 1 uppercase
- ✅ At least 1 lowercase
- ✅ At least 1 number
- ✅ At least 1 special character (!@#$%^&*)
- ✅ Test case: "123213Abhi@" ✅

### Role Validation
- ✅ Required
- ✅ Must be from enum:
  - CITIZEN_PASSENGER
  - TRANSPORT_OFFICER
  - PROGRAM_MANAGER ← Test case
  - ADMINISTRATOR
  - COMPLIANCE_OFFICER
  - GOVERNMENT_AUDITOR

---

## 🔐 User Status Rules

**After Signup**: Status = PENDING
- User cannot login
- Email shows: "⏳ Your account is awaiting admin approval"

**After Admin Approval**: Status = ACTIVE
- User can login
- Normal access granted

---

## 📊 Expected HTTP Status

- ✅ 201 Created - Signup successful
- ❌ 400 Bad Request - Validation failed
- ❌ 409 Conflict - Email/Phone already exists
- ❌ 500 Server Error - Unexpected error

---

## 🧪 Test with cURL

```bash
curl -X POST http://localhost:8081/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "name": "sai",
    "email": "sai@test.com",
    "phone": "1212121212",
    "password": "123213Abhi@",
    "role": "PROGRAM_MANAGER"
  }'
```

**Expected Success Response**:
```json
{
  "userId": 1,
  "name": "sai",
  "email": "sai@test.com",
  "phone": "1212121212",
  "role": "PROGRAM_MANAGER",
  "status": "PENDING"
}
```

---

## 🚨 Common Issues

### Issue 1: User Already Exists
**Error**: `"sai@test.com" already exists`
**Solution**: Try different email

### Issue 2: Missing Fields
**Error**: 400 Bad Request
**Solution**: Ensure all 5 fields are present

### Issue 3: Invalid Role
**Error**: Role "INVALID_ROLE" not found
**Solution**: Use one of the 6 valid roles

### Issue 4: Weak Password
**Error**: Password validation failed
**Solution**: Use password with uppercase, lowercase, number, special char

### Issue 5: Endpoint Not Found
**Error**: 404 Not Found
**Solution**: Implement the `/auth/signup` endpoint

---

## ✨ Frontend is Ready!

✅ Frontend is sending correct data
✅ Frontend is sending to correct URL
✅ Frontend data format is correct
✅ Frontend validation passes

**Just need backend to implement the endpoint!**

---

## 📋 Implementation Checklist

- [ ] UserCreateRequest DTO created
- [ ] UserResponse DTO exists
- [ ] /auth/signup endpoint created
- [ ] Email uniqueness checked
- [ ] Phone uniqueness checked
- [ ] Password encoded
- [ ] User status set to PENDING
- [ ] 201 status returned
- [ ] Response format correct
- [ ] Error messages clear
- [ ] Tested with cURL
- [ ] Tested with frontend

---

**Frontend Status**: ✅ Ready
**Backend Status**: ⏳ Implement now!
