# SignUp Flow Implementation Guide

## Overview
The application now has a proper signup flow that asks users "Who are you?" and routes them to the appropriate signup page.

## Flow

```
Login Page
    ↓
    "Sign up here" link
    ↓
User Selection Page (/signup-selection)
    ├→ "Continue as Citizen" → Citizen SignUp (/citizen-signup)
    └→ "Continue as Staff" → Staff/Admin SignUp (/signup)
```

## Files Modified/Created

### 1. **UserSelection.jsx** - Initial Selection Page
**Location:** `src/pages/features/authentication/UserSelection.jsx`

Shows two attractive cards for users to choose:
- **Citizen** - Routes to citizen signup (no role selection)
- **Staff/Admin** - Routes to staff signup (with role dropdown)

### 2. **UserSelection.css** - Selection Page Styling
**Location:** `src/pages/features/authentication/UserSelection.css`

Beautiful gradient background with hover effects and responsive design.

### 3. **CitizenSignUp.jsx** - For Citizens (Unchanged Logic)
**Location:** `src/pages/features/authentication/CitizenSignUp.jsx`

**Important:** Does NOT send any role to backend. Backend auto-assigns `CITIZEN_PASSENGER` role.

**Signup data sent:**
```javascript
{
  name: string,
  email: string,
  phone: string (10 digits),
  password: string (8+ chars, uppercase, lowercase, number, special char),
  dob: date,
  gender: string,
  address: string,
  status: 'ACTIVE'
  // NO ROLE SENT - Backend sets it automatically
}
```

### 4. **SignUp.jsx** - For Staff/Admin
**Location:** `src/pages/features/authentication/SignUp.jsx`

**Changes:**
- Default role changed from `CITIZEN_PASSENGER` to `TRANSPORT_OFFICER`
- Uses RoleDropdown component with staff/admin roles only

**Available Roles:**
- TRANSPORT_OFFICER (default)
- PROGRAM_MANAGER
- ADMINISTRATOR
- COMPLIANCE_OFFICER
- GOVERNMENT_AUDITOR

**Signup data sent:**
```javascript
{
  name: string,
  email: string,
  phone: string (10 digits),
  password: string (8+ chars, uppercase, lowercase, number, special char),
  role: string (selected from dropdown),
  status: 'ACTIVE'
}
```

### 5. **RoleDropdown.jsx** - Role Selection Component
**Location:** `src/components/RoleDropdown.jsx`

**Removed:** CITIZEN_PASSENGER role
**Remaining Roles for Staff/Admin:**
- TRANSPORT_OFFICER
- PROGRAM_MANAGER
- ADMINISTRATOR
- COMPLIANCE_OFFICER
- GOVERNMENT_AUDITOR

### 6. **RoleDropdown.css** - Dropdown Styling
**Location:** `src/components/RoleDropdown.css`

Modern dropdown with animations and responsive design.

### 7. **App.jsx** - Updated Routes
**Changes:**
- Added `/signup-selection` route → UserSelection component
- Updated `/signup` route → SignUp component (staff/admin)
- Updated `/citizen-signup` route → CitizenSignUp component
- Removed `/register` route

**Current routes:**
```
/signup-selection       → UserSelection (choose citizen or staff)
/signup                 → SignUp (staff/admin signup with role dropdown)
/citizen-signup         → CitizenSignUp (citizen signup, no role)
/login                  → Login page
```

### 8. **Login.jsx** - Updated Link
**Change:** Signup link now points to `/signup-selection` instead of `/register`

## Error Resolution

### Error: "Invalid user role!"
This was caused when citizens were sent with CITIZEN_PASSENGER role.

**Solution:**
- CitizenSignUp now sends NO role
- Backend automatically assigns CITIZEN_PASSENGER role to citizen signups
- Staff/Admin signups send specific role from dropdown

## Data Format Examples

### Citizen Signup Request (NO role)
```javascript
POST /auth/citizen/signup
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "1234567890",
  "password": "SecurePass123!",
  "dob": "1995-05-15",
  "gender": "M",
  "address": "123 Main St",
  "status": "ACTIVE"
}
```

### Staff/Admin Signup Request (with role)
```javascript
POST /auth/signup
{
  "name": "Jane Smith",
  "email": "jane@example.com",
  "phone": "0987654321",
  "password": "SecurePass456!",
  "role": "TRANSPORT_OFFICER",
  "status": "ACTIVE"
}
```

## Setup Complete ✓

All files have been created and updated. The signup flow is now:
1. User clicks "Sign up" on login page
2. Routed to UserSelection page
3. Chooses Citizen or Staff/Admin
4. Appropriate signup form loads
5. Data sent in correct format to backend
