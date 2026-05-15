# Frontend-Backend API Contract

This document specifies the exact API request/response format expected by the frontend.

---

## 1. Signup Endpoint

### Request
```
POST /auth/signup
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "9876543210",
  "role": "CITIZEN_PASSENGER",
  "password": "SecurePass123!"
}
```

### Response - Success (201 Created)
```json
{
  "status": 201,
  "data": {
    "userId": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "9876543210",
    "role": "CITIZEN_PASSENGER",
    "status": "PENDING"
  },
  "message": "User registered successfully. Awaiting admin approval."
}
```

### Response - Error (400/409)
```json
{
  "status": 400,
  "message": "Email already exists" 
  
  // OR
  
  "status": 409,
  "message": "Phone number already registered"
  
  // OR
  
  "status": 400,
  "message": "Invalid password format"
}
```

---

## 2. Forgot Password - Request OTP

### Request
```
POST /auth/forgot-password
Content-Type: application/json

{
  "email": "john@example.com"
}
```

### Response - Success (200 OK)
```json
{
  "status": 200,
  "data": {
    "resetToken": "abc123def456ghi789jkl"
  },
  "message": "OTP sent to your email. Valid for 15 minutes."
}
```

### Response - Error (404)
```json
{
  "status": 404,
  "message": "Email not found in our records"
}
```

---

## 3. Reset Password

### Request
```
POST /auth/reset-password
Content-Type: application/json

{
  "email": "john@example.com",
  "otp": "123456",
  "newPassword": "NewSecurePass123!",
  "resetToken": "abc123def456ghi789jkl"
}
```

### Response - Success (200 OK)
```json
{
  "status": 200,
  "message": "Password reset successfully. Please login with your new password."
}
```

### Response - Error (400)
```json
{
  "status": 400,
  "message": "OTP expired. Please request a new one."
  
  // OR
  
  "status": 400,
  "message": "Invalid OTP. Please check and try again."
  
  // OR
  
  "status": 400,
  "message": "Password does not meet security requirements"
}
```

---

## 4. Login Endpoint (Updated)

### Request
```
POST /auth/login
Content-Type: application/json

{
  "phone": "9876543210",
  "password": "SecurePass123!"
}
```

### Response - Success (200 OK)
```json
{
  "status": 200,
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
      "id": 1,
      "name": "John Doe",
      "email": "john@example.com",
      "phone": "9876543210",
      "role": "CITIZEN_PASSENGER",
      "status": "ACTIVE"
    }
  },
  "message": "Login successful"
}
```

### Response - Error: PENDING Status (401 Unauthorized)
```json
{
  "status": 401,
  "message": "Your account is awaiting admin approval. Please contact the administrator."
}
```

### Response - Error: SUSPENDED Status (403 Forbidden)
```json
{
  "status": 403,
  "message": "Your account has been suspended. Please contact the administrator."
}
```

### Response - Error: INACTIVE Status (403 Forbidden)
```json
{
  "status": 403,
  "message": "Your account is currently inactive. Please contact the administrator."
}
```

### Response - Error: Invalid Credentials (401)
```json
{
  "status": 401,
  "message": "Invalid phone number or password"
}
```

---

## 5. Admin Approval Endpoint

### Request
```
PUT /users/{adminId}/approve/{userId}
Content-Type: application/json
Authorization: Bearer {admin_token}
```

### Response - Success (200 OK)
```json
{
  "status": 200,
  "message": "User approved successfully",
  "data": {
    "userId": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "status": "ACTIVE"
  }
}
```

### Response - Error (403 Forbidden)
```json
{
  "status": 403,
  "message": "Only administrators can approve users"
}
```

---

## Frontend Expectations

### Token Format (JWT)
The JWT token returned should have this payload structure:
```json
{
  "id": 1,
  "name": "John Doe",
  "email": "john@example.com",
  "role": "CITIZEN_PASSENGER",
  "status": "ACTIVE",
  "iat": 1715046000,
  "exp": 1715132400
}
```

### Error Handling
Frontend checks for these specific messages:
- "PENDING" or "pending" or "approval" → Shows approval message
- "SUSPENDED" or "suspended" → Shows account suspended message
- "INACTIVE" or "inactive" → Shows account inactive message
- Any other message → Shows generic error

---

## HTTP Status Codes

| Code | Meaning | When Used |
|------|---------|-----------|
| 200 | OK | Successful login, password reset |
| 201 | Created | Successful signup |
| 400 | Bad Request | Invalid input, validation errors |
| 401 | Unauthorized | Invalid credentials, PENDING status |
| 403 | Forbidden | SUSPENDED/INACTIVE status, permission denied |
| 404 | Not Found | User/email not found |
| 409 | Conflict | Email/phone already exists |
| 429 | Too Many Requests | Rate limit exceeded (OTP attempts) |
| 500 | Server Error | Internal server error |

---

## CORS Headers Required

```
Access-Control-Allow-Origin: http://localhost:5173 (or your frontend URL)
Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS
Access-Control-Allow-Headers: Content-Type, Authorization
Access-Control-Allow-Credentials: true
```

---

## Rate Limiting Recommendations

1. **Signup**: 5 attempts per IP per hour
2. **Forgot Password**: 3 attempts per email per 15 minutes
3. **OTP Verification**: 5 attempts per email
4. **Login**: 5 failed attempts per IP per 15 minutes

---

## Security Headers Recommended

```
X-Content-Type-Options: nosniff
X-Frame-Options: DENY
X-XSS-Protection: 1; mode=block
Strict-Transport-Security: max-age=31536000; includeSubDomains
```

---

## Email Templates

### OTP Email
```
Subject: Your Password Reset OTP

Hello {UserName},

Your password reset OTP is: {OTP_CODE}

This OTP is valid for 15 minutes.
Do not share this OTP with anyone.

If you didn't request this, please ignore this email.

Best regards,
TranspoGov Team
```

### Signup Confirmation
```
Subject: Welcome to TranspoGov!

Hello {UserName},

Thank you for signing up for TranspoGov!
Your account has been created and is awaiting admin approval.

We will notify you via email once your account is approved.

In the meantime, you can explore our website.

Best regards,
TranspoGov Team
```

### Approval Notification
```
Subject: Your TranspoGov Account is Approved!

Hello {UserName},

Great news! Your account has been approved by our administrator.

You can now login to TranspoGov using your credentials.

Login URL: {APP_URL}/login

Best regards,
TranspoGov Team
```

---

## Example cURL Commands for Testing

### Signup
```bash
curl -X POST http://localhost:8080/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "9876543210",
    "role": "CITIZEN_PASSENGER",
    "password": "SecurePass123!"
  }'
```

### Forgot Password
```bash
curl -X POST http://localhost:8080/auth/forgot-password \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com"
  }'
```

### Reset Password
```bash
curl -X POST http://localhost:8080/auth/reset-password \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "otp": "123456",
    "newPassword": "NewSecurePass123!",
    "resetToken": "abc123def456ghi789jkl"
  }'
```

### Login
```bash
curl -X POST http://localhost:8080/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "phone": "9876543210",
    "password": "SecurePass123!"
  }'
```

---

## Testing Scenarios

### Scenario 1: Happy Path - Signup to Login
1. POST /auth/signup → 201 Created (status: PENDING)
2. Admin approves user (status: ACTIVE)
3. POST /auth/login → 200 OK (receives token)
4. Access protected routes with token

### Scenario 2: Password Reset
1. POST /auth/forgot-password → 200 OK
2. User receives OTP in email
3. POST /auth/reset-password with OTP → 200 OK
4. POST /auth/login with new password → 200 OK

### Scenario 3: Pending User Login
1. New user signs up → status: PENDING
2. POST /auth/login → 401 Unauthorized
3. Message: "Your account is awaiting admin approval"
4. Cannot access dashboard

### Scenario 4: Validation Errors
1. POST /auth/signup with invalid email → 400 Bad Request
2. POST /auth/signup with weak password → 400 Bad Request
3. POST /auth/signup with duplicate email → 409 Conflict

---

**Last Updated**: May 7, 2026
**Frontend Status**: ✅ Ready
**Backend Status**: ⏳ Awaiting Implementation
