# Pending Users UI - Quick Start

## What's New?

After admin login, the admin can now view all pending users awaiting approval through an intuitive UI.

## How to Access

1. **Login as Admin** with your admin credentials
2. Click **"User Management"** in the sidebar
3. The **"Pending Users"** tab will be displayed by default
4. View all pending users in a clean table format

## Key Features

| Feature | Description |
|---------|-------------|
| 📋 **View Details** | Click the eye icon to see full user information |
| ✅ **Approve User** | Click the checkmark icon to approve user with optional notes |
| ❌ **Reject User** | Click the X icon to reject user (requires reason) |
| 🔄 **Refresh** | Click "Refresh" button to reload the pending users list |

## What Gets Displayed

For each pending user, you can see:
- **ID** - Unique user identifier
- **Name** - User's full name
- **Email** - User's email address
- **Phone** - User's phone number
- **Role** - User's assigned role (ADMINISTRATOR, OPERATOR, etc.)
- **Created Date** - When the user registered
- **Status** - Current status (PENDING)
- **Actions** - View, Approve, or Reject options

## User Approval/Rejection Flow

### Approving a User
1. Click the ✅ (checkmark) button in the Actions column
2. A modal window opens showing user details
3. Optionally add approval notes
4. Click "Approve" button
5. User is approved and removed from pending list

### Rejecting a User
1. Click the ❌ (X) button in the Actions column
2. A modal window opens showing user details
3. **Enter a rejection reason** (mandatory field)
4. Click "Reject" button
5. User is rejected and removed from pending list

## UI Components

### Table
- Striped rows for better readability
- Hover effects to highlight rows
- Responsive design for all screen sizes
- Badge indicators for status and role

### Modal Dialog
- Shows complete user information
- Disabled fields (read-only display)
- Text area for notes (approval) or reason (rejection)
- Action buttons at the bottom

### Status Indicators
- **PENDING** (Yellow badge) - Awaiting approval
- **ADMINISTRATOR** (Blue badge) - Role indicator
- **OPERATOR** (Blue badge) - Role indicator

## Mobile Responsiveness

The UI automatically adjusts for:
- **Desktop** - Full table with side-by-side layout
- **Tablet** - Adjusted spacing and button arrangement
- **Mobile** - Stacked buttons and optimized table view

## Error Handling

If something goes wrong:
- Error messages appear at the top of the table
- Load spinner prevents accidental actions
- Refresh button helps retry failed operations

## Files Modified/Created

### New Files
✅ `src/pages/features/user/PendingUsers.jsx` - Main component
✅ `src/pages/features/user/PendingUsers.css` - Styling
✅ `src/pages/features/user/UserManagement.css` - Tab styling

### Updated Files
✏️ `src/pages/features/user/UserManagement.jsx` - Added tabs interface
✏️ `src/axios/auth_api.js` - Exported pendingUsers function

## API Endpoint Used

```
GET http://localhost:8081/users/pending
```

Returns a list of all users with PENDING status.

## Keyboard Shortcuts (Future Enhancement)

- `R` - Refresh pending users
- `Escape` - Close modal

## Need Help?

- Hover over buttons to see tooltips
- Check browser console for error details
- Review `PENDING_USERS_UI_GUIDE.md` for detailed documentation

## Next Steps

- Implement backend endpoints for approve/reject actions
- Add email notifications
- Add audit logging for approval/rejection actions
- Add bulk operations

---

**Last Updated**: May 7, 2026
**Status**: Ready for Testing
