backend-implementation-guide.md

# Backend Implementation Guide for Authentication System

This guide outlines the required backend changes to support the new signup, admin approval, and forgot password functionality.

## 1. Update AuthenticationController

The backend authentication controller needs new endpoints:

### Endpoint 1: Signup (POST /auth/signup)
```java
@PostMapping("/signup")
public ResponseEntity<UserResponse> signup(@RequestBody UserCreateRequest userCreateRequest) {
    // Validate input
    // Create new user with status = PENDING (not ACTIVE)
    // Send confirmation email with OTP (optional but recommended)
    // Return 201 Created with UserResponse
    
    UserResponse response = userService.createUserWithPendingStatus(userCreateRequest);
    return ResponseEntity.status(HttpStatus.CREATED).body(response);
}
```

### Endpoint 2: Request Password Reset (POST /auth/forgot-password)
```java
@PostMapping("/forgot-password")
public ResponseEntity<Map<String, String>> requestPasswordReset(@RequestBody Map<String, String> request) {
    String email = request.get("email");
    
    // Verify email exists
    // Generate OTP (6 digits) and store in cache/database with expiry (10-15 minutes)
    // Send OTP to email
    // Return resetToken that will be used in password reset endpoint
    
    String resetToken = authService.generatePasswordResetOTP(email);
    return ResponseEntity.ok(Map.of("message", "OTP sent to email", "resetToken", resetToken));
}
```

### Endpoint 3: Reset Password (POST /auth/reset-password)
```java
@PostMapping("/reset-password")
public ResponseEntity<Map<String, String>> resetPassword(@RequestBody PasswordResetRequest request) {
    // Validate email exists
    // Verify OTP is correct
    // Verify OTP has not expired
    // Update user password
    // Clear OTP from cache/database
    // Return success message
    
    authService.resetUserPassword(request.getEmail(), request.getOtp(), request.getNewPassword());
    return ResponseEntity.ok(Map.of("message", "Password reset successfully"));
}
```

## 2. Create DTOs

### PasswordResetRequest.java
```java
package com.cts.transport_gov.authentication_service.dto;

import lombok.Data;

@Data
public class PasswordResetRequest {
    private String email;
    private String otp;
    private String newPassword;
    private String resetToken;
}
```

## 3. Update LoginUser Endpoint Logic

In the login endpoint, add status checking:

```java
// In login endpoint, after verifying credentials:
User user = userService.findByPhone(phone);

if (user.getStatus() == UserStatus.PENDING) {
    throw new Exception("Your account is awaiting admin approval. Please contact administrator.");
}

if (user.getStatus() == UserStatus.SUSPENDED) {
    throw new Exception("Your account has been suspended. Please contact administrator.");
}

if (user.getStatus() == UserStatus.INACTIVE) {
    throw new Exception("Your account is inactive. Please contact administrator.");
}

// Only allow ACTIVE users to login
if (user.getStatus() != UserStatus.ACTIVE) {
    throw new Exception("Invalid account status");
}

// Proceed with token generation
```

## 4. Update UserService

Add these methods to IUserService and UserService:

```java
// Create user with PENDING status
UserResponse createUserWithPendingStatus(UserCreateRequest request);

// Generate and store OTP
String generatePasswordResetOTP(String email) throws Exception;

// Verify and reset password
void resetUserPassword(String email, String otp, String newPassword) throws Exception;

// Admin approval method
UserResponse approveUser(Long adminId, Long userId) throws Exception;
```

## 5. OTP Storage Strategy

### Option A: Using Cache (Redis)
```
Key: "otp:{email}"
Value: OTPData object containing:
  - otpCode (6 digits)
  - createdAt (timestamp)
  - expiryTime (15 minutes)
  - resetToken (UUID)
```

### Option B: Using Database
Create an OTP_REQUESTS table:
```sql
CREATE TABLE otp_requests (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    email VARCHAR(255) NOT NULL UNIQUE,
    otp_code VARCHAR(6) NOT NULL,
    reset_token VARCHAR(255) UNIQUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    expires_at TIMESTAMP,
    verified BOOLEAN DEFAULT FALSE,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

## 6. Validation Requirements

### Password Validation
- Minimum 8 characters
- At least one uppercase letter
- At least one lowercase letter
- At least one digit
- At least one special character (!@#$%^&*)

### Email Validation
- Must be valid email format
- Should be unique in the system

### Phone Validation
- Must be 10 digits
- Should be unique in the system

## 7. Error Handling

Return appropriate HTTP status codes:
- 201 Created: Successful signup
- 200 OK: Successful password reset
- 400 Bad Request: Validation errors
- 401 Unauthorized: Invalid credentials
- 404 Not Found: User not found
- 409 Conflict: Email/Phone already exists
- 429 Too Many Requests: Too many OTP attempts

## 8. Email Service Integration

Implement email sending for:
1. Account Signup Confirmation (with OTP)
2. Password Reset OTP
3. Admin Approval Notification
4. Account Suspended/Inactive Notification

Example:
```java
public void sendPasswordResetOTP(String email, String otp) {
    String subject = "Password Reset OTP";
    String body = "Your password reset OTP is: " + otp + "\n" +
                  "This OTP is valid for 15 minutes.\n" +
                  "Do not share this OTP with anyone.";
    
    emailService.sendEmail(email, subject, body);
}
```

## 9. Admin Approval Endpoint

Update the existing approveUser endpoint:

```java
@PutMapping("/{adminId}/approve/{userId}")
public ResponseEntity<String> approveUser(
    @PathVariable Long adminId, 
    @PathVariable Long userId) {
    
    // Verify adminId has ADMINISTRATOR or GOVERNMENT_AUDITOR role
    // Update user status from PENDING to ACTIVE
    // Send approval email to user
    // Log this action in AuditLog
    
    return ResponseEntity.ok("User approved successfully");
}
```

## 10. Security Considerations

1. **OTP Attempts**: Limit OTP verification attempts (max 5 attempts)
2. **OTP Expiry**: Set OTP expiry to 15 minutes
3. **Password Reset Token**: Make reset tokens time-limited and one-time use
4. **Rate Limiting**: Limit signup/password reset requests per IP
5. **HTTPS**: Always use HTTPS for authentication endpoints
6. **CORS**: Configure CORS to allow frontend domain

## 11. Frontend Integration Points

The frontend expects these responses:

### Signup Response
```json
{
  "status": 201,
  "data": {
    "userId": 123,
    "name": "John Doe",
    "email": "john@example.com",
    "role": "CITIZEN_PASSENGER",
    "status": "PENDING"
  },
  "message": "Signup successful. Awaiting admin approval."
}
```

### Login Response (Error for PENDING)
```json
{
  "status": 401,
  "message": "Your account is awaiting admin approval. Please contact administrator."
}
```

### Password Reset OTP Response
```json
{
  "status": 200,
  "data": {
    "resetToken": "uuid-token-123"
  },
  "message": "OTP sent to your email"
}
```

### Password Reset Response
```json
{
  "status": 200,
  "message": "Password reset successfully. Please login with new password."
}
```
