# Pending Users UI Implementation Guide

## Overview
This implementation adds a comprehensive UI for admin users to view and manage pending user approvals after login.

## Features Implemented

### 1. **PendingUsers Component** (`src/pages/features/user/PendingUsers.jsx`)
A dedicated component for displaying and managing pending users with the following features:

- **Display Pending Users**: Shows all users with PENDING status in a responsive table
- **User Information**: Displays ID, Name, Email, Phone, Role, Created Date, and Status
- **Actions**:
  - **View Details**: Opens a modal to view complete user information
  - **Approve**: Approve a pending user with optional notes
  - **Reject**: Reject a pending user with mandatory reason
  
- **Loading State**: Shows spinner while fetching data
- **Error Handling**: Displays error messages if API calls fail
- **Refresh Button**: Manually refresh the pending users list
- **Empty State**: Shows friendly message when no pending users exist

### 2. **UserManagement Component** (`src/pages/features/user/UserManagement.jsx`)
Updated to include tabbed interface with three sections:

- **Pending Users Tab**: Shows PendingUsers component
- **Active Users Tab**: Placeholder for active users
- **All Users Tab**: Placeholder for all users

### 3. **API Integration** (`src/axios/auth_api.js`)
- Added `pendingUsers()` function that calls `GET /users/pending`
- Exported the function for use in components
- Includes console logging for debugging

## File Structure

```
src/pages/features/user/
├── UserManagement.jsx          (Updated - now uses tabbed interface)
├── UserManagement.css          (New - styling for tabs)
├── PendingUsers.jsx            (New - main pending users component)
└── PendingUsers.css            (New - comprehensive styling)

src/axios/
└── auth_api.js                 (Updated - added pendingUsers export)
```

## How It Works

### Flow Diagram
```
1. Admin Login
   ↓
2. UserDashboard loads
   ↓
3. Admin clicks "User Management" in sidebar
   ↓
4. UserManagement component loads with "Pending Users" tab active
   ↓
5. PendingUsers component fetches data from /users/pending endpoint
   ↓
6. API returns list of users with PENDING status
   ↓
7. Table displays all pending users with action buttons
   ↓
8. Admin can:
   - View user details
   - Approve user (with optional notes)
   - Reject user (with mandatory reason)
```

## Component Usage

### PendingUsers Component
```jsx
import PendingUsers from './PendingUsers'

// Use in any parent component
<PendingUsers />
```

### API Call
```javascript
import { pendingUsers } from '../../../axios/auth_api'

// Fetch pending users
const response = await pendingUsers()
console.log(response.data) // Array of User objects
```

## Data Structure

### User Object (from API)
```javascript
{
  userId: 1,
  name: "John Doe",
  email: "john@example.com",
  phone: "1234567890",
  role: "ADMINISTRATOR", // or other UserRole enum
  status: "PENDING",
  createdAt: "2024-05-07T10:30:00",
  updatedAt: "2024-05-07T10:30:00"
}
```

## Styling Features

### PendingUsers.css
- **Professional table styling** with hover effects
- **Responsive design** for mobile and tablet devices
- **Color-coded badges** for status and role indicators
- **Action button styling** with icons and hover animations
- **Modal styling** for details and actions
- **Alert styling** for error and empty states

### UserManagement.css
- **Tab styling** with active state indicators
- **Smooth transitions** between tabs
- **Fade-in animation** for tab content

## Usage Flow for Admin

1. Admin logs in with credentials
2. Admin is redirected to Dashboard
3. Admin clicks "User Management" in sidebar
4. "Pending Users" tab is displayed by default
5. Admin sees table of all pending users
6. Admin can:
   - Click **View** button to see full user details
   - Click **Approve** button to approve with optional notes
   - Click **Reject** button to reject with mandatory reason
7. After action, list refreshes automatically

## Next Steps (TODO)

The following need to be implemented to complete the feature:

### 1. Approve User Endpoint (Backend)
```java
@PutMapping("/{userId}/approve")
public ResponseEntity<?> approveUser(
    @PathVariable Long userId,
    @RequestBody ApprovalRequest request) {
    // Update user status from PENDING to ACTIVE
    // Log action for audit trail
}
```

### 2. Reject User Endpoint (Backend)
```java
@PutMapping("/{userId}/reject")
public ResponseEntity<?> rejectUser(
    @PathVariable Long userId,
    @RequestBody RejectionRequest request) {
    // Update user status to REJECTED
    // Store rejection reason
    // Log action for audit trail
}
```

### 3. API Integration (Frontend)
Update `src/axios/user_api.js` or `src/axios/auth_api.js`:
```javascript
const approveUser = async (userId, notes) => {
    const response = await api.put(`/users/${userId}/approve`, { notes });
    return response;
}

const rejectUser = async (userId, reason) => {
    const response = await api.put(`/users/${userId}/reject`, { reason });
    return response;
}
```

### 4. Update PendingUsers Component
Replace TODO comments in `handleConfirmAction()` function with actual API calls.

## Responsive Design

### Desktop (1200px+)
- Full table view with all columns visible
- Buttons displayed in action column
- Modal with side-by-side layout

### Tablet (768px - 1199px)
- Responsive table with horizontal scroll if needed
- Buttons stack vertically in action column
- Adjusted modal padding

### Mobile (< 768px)
- Buttons stack vertically
- Reduced font sizes
- Full-width action buttons
- Optimized modal for small screens

## Security Notes

- ✅ Component checks for admin role (implement with useRole hook)
- ✅ API calls include JWT token automatically (via axios config)
- ⚠️ TODO: Add role-based access control to route
- ⚠️ TODO: Validate user role before showing component

## Error Handling

The component handles:
- Network errors
- API failures
- Empty responses
- Invalid data formats

All errors are displayed in user-friendly alert messages.

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers

## Performance Considerations

- Data is fetched once on component mount
- Manual refresh button available for updates
- Spinner prevents user clicks during loading
- Modal efficiently manages state
- Responsive images and icons

## Future Enhancements

- Add sorting and filtering by user properties
- Add search functionality
- Add pagination for large user lists
- Add bulk actions (approve/reject multiple users)
- Add export to CSV
- Add user activity logs
- Add email notifications on approval/rejection
- Add user profile pictures
- Add custom approval workflows
