# CTS TranspoGov Frontend - Complete Features Summary

**Project:** CTS-TranspoGovFrontend  
**Branch:** feature/dev_abhishek  
**Last Updated:** May 13, 2026

---

## 📋 Table of Contents

1. [Reset Password Functionality](#reset-password-functionality)
2. [Application Settings](#application-settings)
3. [Dark Mode / Light Mode](#dark-mode--light-mode)
4. [Frequently Asked Questions](#frequently-asked-questions)
5. [Architecture & File Structure](#architecture--file-structure)

---

## 🔑 Reset Password Functionality

### Overview
Complete password reset functionality has been implemented for all user roles including Citizens, Transport Officers, Program Managers, Administrators, Compliance Officers, and Government Auditors.

### Features
- ✅ Phone number auto-populated and read-only
- ✅ New Password field with minimum 6 characters
- ✅ Confirm Password field for verification
- ✅ Real-time form validation
- ✅ Success/Error notifications using Toast
- ✅ Password encryption handled by backend

### Implementation Details

#### For Citizens
**Location:** `src/pages/features/authentication/ProfileDetails.jsx`  
**Access:** Citizen Dashboard → Profile Tab → Reset Password Tab
- Integrated into Profile component
- Tab-based interface with profile information
- Real-time validation and feedback

#### For All User Roles
**Location:** `src/pages/features/authentication/UserResetPassword.jsx`  
**Access:** User Dashboard → "Reset Password" menu item

**Available for roles:**
- TRANSPORT_OFFICER
- PROGRAM_MANAGER
- ADMINISTRATOR
- COMPLIANCE_OFFICER
- GOVERNMENT_AUDITOR

### API Integration
- **Endpoint:** `/auth/reset-password` (Port 8081)
- **Method:** POST
- **Payload:**
  ```json
  {
    "phone": "user_phone_number",
    "newPassword": "new_password"
  }
  ```
- **Backend Updates:** Automatically updates both Citizen and User passwords

### User Flow
1. User logs in to respective dashboard
2. Navigate to "Reset Password" section
3. Enter new password and confirm password
4. Click "Reset Password" button
5. Success notification appears
6. User needs to login again with new password

---

## ⚙️ Application Settings

### Overview
Simplified settings page with Dark Mode toggle and Account Information display.

### Location
- **File:** `src/pages/features/settings/UserSettings.jsx`
- **Access:** User Dashboard → "Settings" menu item
- **Available to:** All authenticated users (all roles)

### Features Included

#### 1. Dark Mode / Light Mode Toggle
- ✅ Single toggle switch
- ✅ Real-time theme application
- ✅ Persisted to localStorage as `appTheme`
- ✅ Smooth transitions between themes

#### 2. Account Information Display
- ✅ **Name:** User's full name (from Redux store)
- ✅ **Email:** User's email address (from Redux store)
- ✅ **Phone:** User's phone number (from Redux store)
- ✅ **Role:** User's assigned role

### Design
- Clean, minimal interface
- Read-only account information
- Professional styling with proper spacing
- Dark mode compatible

---

## 🌙 Dark Mode / Light Mode

### Overview
Complete dark mode implementation across the entire application, accessible from any page without login.

### Features
- ✅ System-wide dark mode toggle
- ✅ Available on all public pages (before login)
- ✅ Available in authenticated dashboards
- ✅ Persists across sessions (localStorage)
- ✅ All Bootstrap components styled for dark mode

### Accessible Pages

#### Public Pages (No Login Required)
1. **Home Page** - `src/pages/Home.jsx`
2. **Login Page** - `src/pages/features/authentication/Login.jsx`
3. **Sign Up Page** - `src/pages/features/authentication/SignUp.jsx`
4. **Citizen Sign Up** - `src/pages/features/authentication/CitizenSignUp.jsx`
5. **About Page** - `src/pages/About.jsx`
6. **Contact Page** - `src/pages/Contact.jsx`
7. **Header** - `src/pages/Header.jsx` (appears on all pages)

#### Authenticated Pages
- **Citizen Dashboard** - Dark mode toggle in Settings/Profile
- **User Dashboard** - Dark mode toggle in Settings
- **All Feature Pages** - Inherit dark mode styling

### Component Details

**Theme Toggle Component:**
- **File:** `src/components/ThemeToggle.jsx`
- **CSS:** `src/components/ThemeToggle.css`
- **Position:** Top-right corner at 80px from top
- **Icon:** Moon (Dark Mode) / Sun (Light Mode)
- **Responsive:** Mobile-friendly with adjusted sizing

### Global Dark Mode CSS
- **File:** `src/styles/dark-mode.css`
- **Applied to:** All Bootstrap components
- **Implementation:** CSS variables and class-based theming

### Color Scheme

#### Light Mode
```
Background Primary: #ffffff
Background Secondary: #f8f9fa
Text Primary: #333333
Text Secondary: #666666
Border Color: #e0e0e0
```

#### Dark Mode
```
Background Primary: #1a1a1a
Background Secondary: #2d2d2d
Text Primary: #ffffff
Text Secondary: #b0b0b0
Border Color: #404040
```

### Technical Implementation
- Uses CSS custom properties (variables)
- Applied via `document.body.classList`
- Stored in localStorage for persistence
- Applied on app initialization
- Smooth transitions between themes

---

## ❓ Frequently Asked Questions

### Location
- **File:** `src/pages/Contact.jsx`
- **Access:** Contact Page → Bottom section
- **Format:** Expandable accordion interface

### FAQ Topics Covered

1. **How do I book a ticket?**
   - Step-by-step booking process
   - Confirmation email details

2. **What is the cancellation policy?**
   - 24-hour cancellation window
   - Refund terms and conditions

3. **How do I reset my password?**
   - Password reset instructions
   - Profile settings access

4. **Is my personal information secure?**
   - Encryption details
   - Data protection compliance

5. **How do I track my ticket or booking?**
   - Real-time tracking features
   - Notification system

6. **How can I contact customer support?**
   - Multiple contact channels
   - 24/7 availability

7. **What should I do if I missed my bus?**
   - Rescheduling options
   - Support contact

8. **Are there group booking discounts?**
   - Group size requirements
   - Custom quote process

9. **What payment methods do you accept?**
   - Credit/Debit cards
   - Digital wallets
   - Cash payments

10. **How do I report a technical issue?**
    - Report channels
    - Required information

11. **How do I track my support ticket?**
    - Ticket ID system
    - Status updates

12. **Additional FAQ items** - Expandable section

---

## 🏗️ Architecture & File Structure

### Key Directories

```
src/
├── components/
│   ├── ThemeToggle.jsx           # Theme switcher component
│   └── ThemeToggle.css           # Theme toggle styling
│
├── pages/
│   ├── Home.jsx                  # Home page with theme toggle
│   ├── Header.jsx                # Header with theme toggle
│   ├── Contact.jsx               # Contact page with FAQs
│   ├── About.jsx                 # About page
│   │
│   ├── dashboards/
│   │   ├── CitizenDashboard.jsx  # Citizen dashboard
│   │   ├── UserDashboard.jsx     # User dashboard for all roles
│   │   └── Dashboard.css         # Dashboard styling
│   │
│   └── features/
│       ├── authentication/
│       │   ├── Login.jsx
│       │   ├── SignUp.jsx
│       │   ├── CitizenSignUp.jsx
│       │   ├── ProfileDetails.jsx        # Password reset (Citizens)
│       │   └── UserResetPassword.jsx     # Password reset (Users)
│       │
│       └── settings/
│           ├── UserSettings.jsx         # Settings page
│           └── UserSettings.css         # Settings styling
│
└── styles/
    └── dark-mode.css            # Global dark mode styling
```

### Component Dependencies

#### Reset Password Flow
```
CitizenDashboard
└── ProfileDetails
    └── UserResetPassword (tab-based)

UserDashboard
└── UserResetPassword (menu-based)
```

#### Settings Flow
```
UserDashboard
└── UserSettings
    ├── Dark Mode Toggle
    └── Account Information
```

#### Theme Toggle Flow
```
ThemeToggle (reusable component)
├── Home.jsx
├── Header.jsx (all pages)
├── Login.jsx
├── SignUp.jsx
├── CitizenSignUp.jsx
├── About.jsx
└── Contact.jsx
```

---

## 🔄 Data Flow

### Authentication Flow
1. User logs in via Login page
2. Credentials sent to `/auth/login` endpoint
3. Token stored in localStorage
4. User redirected to appropriate dashboard

### Password Reset Flow
1. User clicks "Reset Password"
2. Phone number auto-populated
3. User enters new password
4. Validation performed
5. POST to `/auth/reset-password` with phone & newPassword
6. Backend updates Citizen and User passwords
7. Success notification displayed
8. User can login with new password

### Theme Persistence Flow
1. User toggles theme on any page
2. Theme preference saved to localStorage (`appTheme`)
3. CSS variables updated globally
4. All pages reflect the theme change
5. On app reload, saved theme is restored

---

## 🚀 Deployment Checklist

- ✅ All components created and integrated
- ✅ API endpoints configured (port 8081 for frontend API, 8082 for backend)
- ✅ Theme persistence implemented
- ✅ Dark mode styling complete
- ✅ Password reset for all roles
- ✅ Settings page simplified
- ✅ FAQ section added
- ✅ Responsive design verified
- ✅ Error handling implemented
- ✅ Toast notifications added

---

## 📝 Important Notes

### Backend Requirements
- **Port:** 8082 (Authentication service)
- **Endpoint:** `/auth/reset-password`
- **Expects:** Phone number and new password
- **Returns:** Success/Error message

### Frontend Configuration
- **Port:** 8081 (Main frontend API)
- **Theme:** localStorage `appTheme` key
- **Settings:** localStorage `appSettings` key

### Browser Compatibility
- Modern browsers supporting CSS variables
- localStorage support required
- ES6+ JavaScript support

---

## 📞 Support & Contact

For any issues or questions regarding these features, contact the development team or refer to the FAQ section on the Contact page.

---

**End of Document**
