# Backend Setup Instructions

## 1. Add CORS Configuration

### Step 1: Create CorsConfig.java

Create a new file in your backend:
```
src/main/java/com/cts/transport_gov/authentication_service/config/CorsConfig.java
```

Copy the content from `docs/CorsConfig.java` in your frontend repo.

### Step 2: Update AuthController

Replace your current `AuthController.java` with the updated version from `docs/AuthController_Updated.java`

Key changes:
- ✅ Added `@CrossOrigin` annotation for additional CORS support
- ✅ Added proper logging for debugging
- ✅ Added endpoint documentation with example request bodies
- ✅ Added error handling with try-catch blocks
- ✅ Added health check endpoint

## 2. Verify Your DTOs

### CitizenCreateRequest.java should have:
```java
package com.cts.transport_gov.authentication_service.dto;

import java.time.LocalDate;
import com.cts.transport_gov.authentication_service.enums.CitizenStatus;
import lombok.Data;

@Data
public class CitizenCreateRequest {
    private String name;
    private LocalDate dob;
    private String gender;
    private String address;
    private String phone;
    private String password;
    private String email;           // ✅ MUST have email field
    private CitizenStatus status;
}
```

### UserCreateRequest.java should have:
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
    private String status;
}
```

## 3. Verify Your Services

### CitizenService.save() should handle:
- ✅ Email validation and uniqueness
- ✅ Phone validation and uniqueness
- ✅ Password encoding before saving
- ✅ Default role assignment: `CITIZEN_PASSENGER`
- ✅ Default status: `PENDING_VERIFICATION` or `ACTIVE`

### UserService.save() should handle:
- ✅ Email validation and uniqueness
- ✅ Phone validation and uniqueness
- ✅ Password encoding before saving
- ✅ Validate role (ADMIN, STAFF, etc.)

## 4. Test the Endpoints

### Using Postman:

#### Test 1: Citizen Signup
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

Expected Response:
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

#### Test 2: User Signup
```
POST http://localhost:8081/auth/user/signup
Content-Type: application/json

{
  "name": "Admin User",
  "email": "admin@example.com",
  "phone": "9876543210",
  "password": "Admin@123",
  "role": "ADMIN",
  "status": "ACTIVE"
}
```

#### Test 3: Health Check
```
GET http://localhost:8081/auth/health
```

Expected Response:
```
"Authentication Service is running"
```

## 5. Common Issues & Solutions

### Issue: CORS still blocked
**Solution:** 
1. Restart Spring Boot backend
2. Verify both CorsConfig.java and @CrossOrigin annotation are in place
3. Check frontend URL matches exactly (http://localhost:5173, 5174, or 5175)

### Issue: 400 Bad Request on signup
**Possible causes:**
- Missing required fields in request body
- Email format invalid
- Phone number not 10 digits
- Password doesn't meet requirements

**Solution:** Check the DTO fields match exactly with the request

### Issue: 409 Conflict (Duplicate email/phone)
**Solution:** User already exists - use different email or phone

### Issue: 500 Internal Server Error
**Solution:** 
1. Check backend console logs
2. Verify database connection
3. Ensure DTOs are properly configured

## 6. Frontend Configuration

Your frontend is already configured correctly with:
- ✅ CitizenSignUp component calling `/auth/citizen/signup`
- ✅ CitizenForgotPassword component calling `/auth/reset-password`
- ✅ Proper error handling and validation
- ✅ axios configured with base URL: `http://localhost:8081`

Just ensure your backend is running and CORS is enabled!

## Next Steps

1. ✅ Add CorsConfig.java to backend
2. ✅ Update AuthController.java with new version
3. ✅ Verify all DTOs have required fields
4. ✅ Test with Postman
5. ✅ Restart backend
6. ✅ Test frontend signup

That's it! Your frontend and backend should now communicate without CORS errors.
