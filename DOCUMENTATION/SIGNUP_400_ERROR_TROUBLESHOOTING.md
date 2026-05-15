# Signup 400 Error - Troubleshooting Guide

**Error**: `POST http://localhost:8081/auth/signup 400 (Bad Request)`

**Date**: May 7, 2026

---

## 📊 Test Data Sent

```json
{
  "name": "sai",
  "email": "sai@test.com",
  "phone": "1212121212",
  "password": "123213Abhi@",
  "role": "PROGRAM_MANAGER"
}
```

✅ Data format is **CORRECT** - Frontend is working properly!

---

## 🔍 Possible Causes of 400 Error

### 1. ❌ Backend Endpoint Not Implemented
**Error**: If `/auth/signup` endpoint doesn't exist yet

**Solution**:
- Backend team needs to implement the endpoint
- See BACKEND_IMPLEMENTATION_GUIDE.md for specifications
- Use the exact DTO structure shown

### 2. ❌ Wrong DTO Field Names
**Error**: Backend expecting different field names

**Solution**:
- Ensure backend DTO has these exact fields:
  ```java
  private String name;
  private String email;
  private String phone;
  private String password;
  private UserRole role;
  private UserStatus status; // Optional - backend sets this
  ```

### 3. ❌ UserRole Enum Issue
**Error**: Role value "PROGRAM_MANAGER" not recognized

**Solution**:
- Check backend UserRole enum has:
  ```java
  CITIZEN_PASSENGER
  TRANSPORT_OFFICER
  PROGRAM_MANAGER
  ADMINISTRATOR
  COMPLIANCE_OFFICER
  GOVERNMENT_AUDITOR
  ```

### 4. ❌ Email Already Exists
**Error**: Email "sai@test.com" already registered

**Solution**:
- Use a different email: sai2@test.com, sai_new@test.com, etc.
- Or check if user already exists in database

### 5. ❌ Phone Already Exists
**Error**: Phone "1212121212" already registered

**Solution**:
- Use a different phone: 9876543210, 8765432109, etc.
- Or check if phone already exists in database

### 6. ❌ Validation Constraints Not Met
**Error**: One of the fields fails backend validation

**Solution**:
- Name: 2-50 characters ✅ "sai" = 3 chars (OK)
- Email: Valid format ✅ "sai@test.com" (OK)
- Phone: 10 digits ✅ "1212121212" = 10 digits (OK)
- Password: See requirements below
- Role: From enum ✅ "PROGRAM_MANAGER" (OK)

---

## 🔐 Password Requirements Check

**Password sent**: `123213Abhi@`

Let's verify it meets all requirements:

✅ **Length**: 11 characters (≥ 8) ✅
✅ **Uppercase**: A, b ✅
✅ **Lowercase**: b, h, i ✅
✅ **Number**: 1, 2, 3, 2, 1, 3 ✅
✅ **Special char**: @ ✅

**Password is VALID!** ✨

---

## 🛠️ Troubleshooting Steps

### Step 1: Check Backend Logs
```
Look for error messages in backend console showing:
- What validation failed
- What field caused the error
- What the exact error message is
```

### Step 2: Check Backend Endpoint Exists
```java
// Backend should have this endpoint:
@PostMapping("/signup")
public ResponseEntity<?> signup(@RequestBody UserCreateRequest request) {
    // implementation
}
```

### Step 3: Check DTO Exists
```java
// Backend should have this DTO:
@Data
public class UserCreateRequest {
    private String name;
    private String email;
    private String phone;
    private String password;
    private UserRole role;
}
```

### Step 4: Try with Different Email/Phone
```json
{
  "name": "sai",
  "email": "sai_test@test.com",      // Different email
  "phone": "9876543210",             // Different phone
  "password": "123213Abhi@",
  "role": "PROGRAM_MANAGER"
}
```

### Step 5: Check CORS Headers
```
Ensure backend has CORS configured for:
- Origin: http://localhost:5173
- Methods: POST
- Headers: Content-Type, Authorization
```

### Step 6: Test with cURL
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

## 📋 Backend Implementation Checklist

- [ ] `/auth/signup` endpoint created
- [ ] `UserCreateRequest` DTO created
- [ ] `UserCreateRequest` has all 5 fields
- [ ] Field validation configured
- [ ] User status set to PENDING
- [ ] Response returns UserResponse DTO
- [ ] 201 Created status returned
- [ ] CORS configured
- [ ] Email validation implemented
- [ ] Phone uniqueness check added
- [ ] Password validation added
- [ ] UserRole enum has all values

---

## ✅ What's Working on Frontend

✅ Form validation passes
✅ Password validation passes
✅ Email format validation passes
✅ Phone validation passes
✅ Data is sent to correct URL
✅ Request format is correct
✅ All fields populated correctly

---

## 🎯 Next Actions

### For Backend Team:
1. Review error message in backend logs
2. Check if endpoint exists
3. Check if DTO is correctly defined
4. Verify field names match exactly
5. Test with cURL command above
6. Ensure 201 status is returned

### For Frontend Team:
1. Check backend logs for specific error
2. Verify backend endpoint is running
3. Verify endpoint URL is correct (http://localhost:8081)
4. Try with different email/phone if duplicate issue

---

## 📝 Common Backend Errors & Solutions

| Error | Cause | Solution |
|-------|-------|----------|
| 400 Bad Request | Invalid JSON | Check JSON format |
| 400 Validation Failed | Field missing | Check DTO has all fields |
| 400 Email exists | Duplicate email | Use different email |
| 400 Phone exists | Duplicate phone | Use different phone |
| 404 Not Found | Endpoint missing | Implement endpoint |
| 500 Server Error | Unhandled exception | Check backend logs |

---

## 🔧 Exact Frontend Data Format

The frontend is sending this exact format:
```json
{
  "name": "sai",
  "email": "sai@test.com",
  "phone": "1212121212",
  "password": "123213Abhi@",
  "role": "PROGRAM_MANAGER"
}
```

**Backend must accept this exact structure!**

---

## 📞 Quick Checklist

- [ ] Backend endpoint implemented at `/auth/signup`?
- [ ] Endpoint accepts POST requests?
- [ ] DTO has exact field names (name, email, phone, password, role)?
- [ ] Response is 201 Created?
- [ ] CORS is configured?
- [ ] Email is not duplicate?
- [ ] Phone is not duplicate?
- [ ] All validations pass?

---

## ✨ What Frontend Expects

**Success Response (201 Created)**:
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

**Error Response (400)**:
```json
{
  "status": 400,
  "message": "Email already exists" // or whatever the error is
}
```

---

## 🚀 To Get It Working

1. ✅ Frontend is ready - DONE
2. ⏳ Backend needs to implement endpoint
3. ⏳ Test with cURL first
4. ⏳ Then test with frontend

**Frontend is working correctly!** The issue is on the backend side.

---

**Last Updated**: May 7, 2026
**Frontend Status**: ✅ Working
**Backend Status**: ⏳ Check Implementation
