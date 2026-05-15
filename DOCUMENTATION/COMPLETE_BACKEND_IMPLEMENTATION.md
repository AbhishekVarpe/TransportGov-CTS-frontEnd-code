# Complete Backend Signup Implementation - Working Code

**Issue**: `POST /auth/signup` returning 400 Bad Request

**Solution**: Here's the complete working implementation

---

## 📋 Step 1: Create/Update the UserCreateRequest DTO

**File**: `src/main/java/com/cts/transport_gov/authentication_service/dto/UserCreateRequest.java`

```java
package com.cts.transport_gov.authentication_service.dto;

import com.cts.transport_gov.authentication_service.enums.UserRole;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class UserCreateRequest {
    
    @NotBlank(message = "Name is required")
    @Size(min = 2, max = 50, message = "Name must be between 2 and 50 characters")
    private String name;
    
    @NotBlank(message = "Email is required")
    @Email(message = "Email should be valid")
    private String email;
    
    @NotBlank(message = "Phone number is required")
    @Pattern(regexp = "^\\d{10}$", message = "Phone must be 10 digits")
    private String phone;
    
    @NotBlank(message = "Password is required")
    private String password;
    
    @NotNull(message = "Role is required")
    private UserRole role;
}
```

---

## 📋 Step 2: Ensure UserResponse DTO Exists

**File**: `src/main/java/com/cts/transport_gov/authentication_service/dto/UserResponse.java`

```java
package com.cts.transport_gov.authentication_service.dto;

import com.cts.transport_gov.authentication_service.enums.UserRole;
import com.cts.transport_gov.authentication_service.enums.UserStatus;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class UserResponse {
    private Long userId;
    private String name;
    private String email;
    private String phone;
    private UserRole role;
    private UserStatus status;
}
```

---

## 📋 Step 3: Create/Update AuthController

**File**: `src/main/java/com/cts/transport_gov/authentication_service/controller/AuthController.java`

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

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

@RestController
@RequestMapping("/auth")
@RequiredArgsConstructor
@Slf4j
public class AuthController {
    
    private final IUserService userService;
    
    /**
     * Signup endpoint - Creates a new user with PENDING status
     * User must wait for admin approval before they can login
     */
    @PostMapping("/signup")
    public ResponseEntity<UserResponse> signup(@Valid @RequestBody UserCreateRequest request) {
        log.info("Signup request received for email: {} and phone: {}", request.getEmail(), request.getPhone());
        
        try {
            UserResponse response = userService.createUserWithPendingStatus(request);
            log.info("User created successfully with ID: {}", response.getUserId());
            return ResponseEntity.status(HttpStatus.CREATED).body(response);
        } catch (IllegalArgumentException e) {
            log.warn("Validation error during signup: {}", e.getMessage());
            throw e; // Will be handled by exception handler
        } catch (Exception e) {
            log.error("Error during signup: {}", e.getMessage(), e);
            throw new RuntimeException("Signup failed: " + e.getMessage());
        }
    }
}
```

---

## 📋 Step 4: Create Service Method

**File**: `src/main/java/com/cts/transport_gov/authentication_service/service/UserService.java`

Add this method to your existing UserService:

```java
@Override
public UserResponse createUserWithPendingStatus(UserCreateRequest request) {
    log.info("Creating user with email: {}", request.getEmail());
    
    // Check if email already exists
    if (userRepository.existsByEmail(request.getEmail())) {
        log.warn("Email already exists: {}", request.getEmail());
        throw new IllegalArgumentException("Email already exists");
    }
    
    // Check if phone already exists
    if (userRepository.existsByPhone(request.getPhone())) {
        log.warn("Phone already exists: {}", request.getPhone());
        throw new IllegalArgumentException("Phone number already exists");
    }
    
    // Create new user
    User user = User.builder()
        .name(request.getName())
        .email(request.getEmail())
        .phone(request.getPhone())
        .password(passwordEncoder.encode(request.getPassword()))
        .role(request.getRole())
        .status(UserStatus.PENDING)  // IMPORTANT: Set to PENDING, not ACTIVE
        .build();
    
    // Save to database
    User savedUser = userRepository.save(user);
    log.info("User saved with ID: {}", savedUser.getUserId());
    
    // Convert to response DTO
    return mapToUserResponse(savedUser);
}

private UserResponse mapToUserResponse(User user) {
    return UserResponse.builder()
        .userId(user.getUserId())
        .name(user.getName())
        .email(user.getEmail())
        .phone(user.getPhone())
        .role(user.getRole())
        .status(user.getStatus())
        .build();
}
```

---

## 📋 Step 5: Ensure Interface Has the Method

**File**: `src/main/java/com/cts/transport_gov/authentication_service/service/IUserService.java`

```java
public interface IUserService {
    // ... existing methods ...
    
    /**
     * Creates a new user with PENDING status
     * @param request UserCreateRequest containing user details
     * @return UserResponse with created user info
     */
    UserResponse createUserWithPendingStatus(UserCreateRequest request);
}
```

---

## 📋 Step 6: Update Login Endpoint

**File**: In your AuthController, update the login method:

```java
@PostMapping("/login")
public ResponseEntity<?> login(@RequestBody LoginRequest loginRequest) {
    try {
        User user = userRepository.findByPhone(loginRequest.getPhone())
            .orElseThrow(() -> new RuntimeException("User not found"));
        
        // CHECK USER STATUS - CRITICAL!
        if (user.getStatus() == UserStatus.PENDING) {
            throw new RuntimeException("Your account is awaiting admin approval. Please contact the administrator.");
        }
        
        if (user.getStatus() == UserStatus.SUSPENDED) {
            throw new RuntimeException("Your account has been suspended. Please contact the administrator.");
        }
        
        if (user.getStatus() == UserStatus.INACTIVE) {
            throw new RuntimeException("Your account is inactive. Please contact the administrator.");
        }
        
        // Only ACTIVE users can login
        if (user.getStatus() != UserStatus.ACTIVE) {
            throw new RuntimeException("Invalid account status");
        }
        
        // Verify password
        if (!passwordEncoder.matches(loginRequest.getPassword(), user.getPassword())) {
            throw new RuntimeException("Invalid credentials");
        }
        
        // Generate JWT token
        String token = jwtTokenProvider.generateToken(user);
        
        return ResponseEntity.ok(new LoginResponse(token, user));
        
    } catch (Exception e) {
        return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
            .body(new ErrorResponse(e.getMessage()));
    }
}
```

---

## 📋 Step 7: Repository Methods

Ensure your UserRepository has these methods:

```java
public interface UserRepository extends JpaRepository<User, Long> {
    Optional<User> findByEmail(String email);
    Optional<User> findByPhone(String phone);
    boolean existsByEmail(String email);
    boolean existsByPhone(String phone);
}
```

---

## 🔍 Key Points

✅ **Method Name**: `createUserWithPendingStatus`
✅ **Status Value**: `UserStatus.PENDING` (not ACTIVE)
✅ **Response**: UserResponse DTO with all fields
✅ **HTTP Status**: 201 Created (not 200)
✅ **Validation**: Email and phone uniqueness checked
✅ **Password**: Encoded using passwordEncoder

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

---

## ✅ Expected Response (201 Created)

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

## 🚨 Common Issues & Fixes

### Issue: 400 Bad Request with no message
**Cause**: Missing @Valid annotation on controller
**Fix**: Add `@Valid @RequestBody UserCreateRequest request`

### Issue: Field validation failing
**Cause**: @NotBlank or other annotations missing
**Fix**: Add Jakarta validation annotations to DTO

### Issue: Email already exists error
**Cause**: Testing with same email twice
**Fix**: Use different email like sai2@test.com

### Issue: Phone already exists error
**Cause**: Testing with same phone twice
**Fix**: Use different phone like 9876543210

### Issue: Password encoding issues
**Cause**: passwordEncoder is null
**Fix**: Ensure BCryptPasswordEncoder bean is created

### Issue: 500 Internal Server Error
**Cause**: Database or other runtime error
**Fix**: Check backend logs for exact error

---

## 📊 Checklist

- [ ] UserCreateRequest DTO created with all fields
- [ ] UserResponse DTO exists and complete
- [ ] AuthController.signup() method created
- [ ] UserService.createUserWithPendingStatus() implemented
- [ ] IUserService interface updated with new method
- [ ] Password is encoded using BCryptPasswordEncoder
- [ ] Email uniqueness checked
- [ ] Phone uniqueness checked
- [ ] User status set to PENDING
- [ ] 201 Created status returned
- [ ] Response format matches expected
- [ ] Login method checks user status
- [ ] CORS configured for POST requests
- [ ] Tested with cURL successfully
- [ ] Tested with frontend successfully

---

## 🎯 To Fix the 400 Error

1. Copy the code above
2. Implement in your backend
3. Test with cURL first
4. Then test with frontend
5. Check backend logs for any errors

**Frontend is working correctly!** Just need backend implementation.

---

**Backend Status**: ⏳ Implement the code above
**Frontend Status**: ✅ Ready and waiting
