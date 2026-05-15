# Backend Implementation Checklist for Pending Users Feature

## Overview
The frontend is now ready to display pending users. To complete the feature, implement these backend endpoints.

## ✅ Completed Backend Tasks

- [x] `GET /users/pending` - Fetch all pending users
  - Location: `UserController.java`
  - Method: `getPendingUsers()`
  - Status: **IMPLEMENTED**

## ⚠️ TODO: Backend Endpoints to Implement

### 1. Approve User Endpoint

**Endpoint**: `PUT /users/{userId}/approve`

**Request Body**:
```json
{
  "adminId": 1,
  "notes": "User verified - approved for access"
}
```

**Response**:
```json
{
  "message": "User approved successfully",
  "userId": 5,
  "previousStatus": "PENDING",
  "newStatus": "ACTIVE"
}
```

**Implementation Details**:
- Update user status from PENDING to ACTIVE
- Record admin ID who approved
- Store approval notes (if provided)
- Create audit log entry
- Send approval email to user
- Return updated user object

**Java Code Skeleton**:
```java
@PutMapping("/{userId}/approve")
public ResponseEntity<?> approveUser(
    @PathVariable Long userId,
    @RequestBody ApprovalRequest request) {
    
    log.info("User {} approval requested by admin {}", userId, request.getAdminId());
    
    // Validate admin role
    User admin = userService.findById(request.getAdminId());
    if (admin.getRole() != UserRole.ADMINISTRATOR) {
        throw new RuntimeException("Only admins can approve users");
    }
    
    // Update user status
    User user = userService.findById(userId);
    user.setStatus(UserStatus.ACTIVE);
    userService.updateUser(user, userId);
    
    // Audit log
    auditLogService.logAction(
        admin.getUserId(), 
        "APPROVE_USER_" + userId, 
        "USER_MANAGEMENT"
    );
    
    return ResponseEntity.ok(new ApprovalResponse(
        "User approved successfully",
        userId,
        UserStatus.PENDING,
        UserStatus.ACTIVE
    ));
}
```

### 2. Reject User Endpoint

**Endpoint**: `PUT /users/{userId}/reject`

**Request Body**:
```json
{
  "adminId": 1,
  "reason": "Does not meet eligibility criteria",
  "emailNotification": true
}
```

**Response**:
```json
{
  "message": "User rejected successfully",
  "userId": 5,
  "previousStatus": "PENDING",
  "newStatus": "REJECTED",
  "rejectionReason": "Does not meet eligibility criteria"
}
```

**Implementation Details**:
- Update user status from PENDING to REJECTED
- Store rejection reason
- Record admin ID who rejected
- Create audit log entry
- Send rejection email to user with reason
- Return updated user object

**Java Code Skeleton**:
```java
@PutMapping("/{userId}/reject")
public ResponseEntity<?> rejectUser(
    @PathVariable Long userId,
    @RequestBody RejectionRequest request) {
    
    log.info("User {} rejection requested by admin {} with reason: {}", 
             userId, request.getAdminId(), request.getReason());
    
    // Validate admin role
    User admin = userService.findById(request.getAdminId());
    if (admin.getRole() != UserRole.ADMINISTRATOR) {
        throw new RuntimeException("Only admins can reject users");
    }
    
    // Update user status
    User user = userService.findById(userId);
    user.setStatus(UserStatus.REJECTED);
    // Store rejection reason (add field to User model if not exists)
    userService.updateUser(user, userId);
    
    // Audit log
    auditLogService.logAction(
        admin.getUserId(), 
        "REJECT_USER_" + userId + "_REASON_" + request.getReason(), 
        "USER_MANAGEMENT"
    );
    
    return ResponseEntity.ok(new RejectionResponse(
        "User rejected successfully",
        userId,
        UserStatus.PENDING,
        UserStatus.REJECTED,
        request.getReason()
    ));
}
```

### 3. Additional Endpoints (Optional Enhancements)

#### Get User by Status
```java
@GetMapping("/status/{status}")
public ResponseEntity<List<User>> getUsersByStatus(@PathVariable UserStatus status) {
    return ResponseEntity.ok(userService.findByStatus(status));
}
```

#### Get Approval History
```java
@GetMapping("/{userId}/approval-history")
public ResponseEntity<?> getApprovalHistory(@PathVariable Long userId) {
    // Return audit logs for this user
}
```

## 📝 DTO Classes to Create

### ApprovalRequest
```java
@Data
@NoArgsConstructor
@AllArgsConstructor
public class ApprovalRequest {
    private Long adminId;
    private String notes;
    private LocalDateTime approvalDate;
}
```

### RejectionRequest
```java
@Data
@NoArgsConstructor
@AllArgsConstructor
public class RejectionRequest {
    private Long adminId;
    private String reason;
    private Boolean emailNotification;
    private LocalDateTime rejectionDate;
}
```

### ApprovalResponse
```java
@Data
@NoArgsConstructor
@AllArgsConstructor
public class ApprovalResponse {
    private String message;
    private Long userId;
    private UserStatus previousStatus;
    private UserStatus newStatus;
    private LocalDateTime timestamp = LocalDateTime.now();
}
```

### RejectionResponse
```java
@Data
@NoArgsConstructor
@AllArgsConstructor
public class RejectionResponse {
    private String message;
    private Long userId;
    private UserStatus previousStatus;
    private UserStatus newStatus;
    private String rejectionReason;
    private LocalDateTime timestamp = LocalDateTime.now();
}
```

## 🗄️ Database Considerations

### Add to User Model (if not exists)
```java
@Column(columnDefinition = "TEXT")
private String rejectionReason;

@Column(name = "approved_by")
private Long approvedByAdminId;

@Column(name = "approved_at")
private LocalDateTime approvedAt;

@Column(name = "rejected_by")
private Long rejectedByAdminId;

@Column(name = "rejected_at")
private LocalDateTime rejectedAt;
```

### Database Migration
```sql
ALTER TABLE users ADD COLUMN rejection_reason TEXT;
ALTER TABLE users ADD COLUMN approved_by BIGINT;
ALTER TABLE users ADD COLUMN approved_at TIMESTAMP;
ALTER TABLE users ADD COLUMN rejected_by BIGINT;
ALTER TABLE users ADD COLUMN rejected_at TIMESTAMP;

ALTER TABLE users ADD CONSTRAINT fk_approved_by 
    FOREIGN KEY (approved_by) REFERENCES users(user_id);
ALTER TABLE users ADD CONSTRAINT fk_rejected_by 
    FOREIGN KEY (rejected_by) REFERENCES users(user_id);
```

## 🔒 Security Checklist

- [ ] Validate admin role before approval/rejection
- [ ] Log all approval/rejection actions
- [ ] Prevent approving already approved users
- [ ] Validate user exists before processing
- [ ] Sanitize rejection reason input
- [ ] Implement rate limiting on approval/rejection endpoints
- [ ] Add request validation (JSR-303)
- [ ] Implement transaction management
- [ ] Add exception handling
- [ ] Test role-based access control

## 📧 Email Integration (Optional)

When user is approved:
```
Subject: Your Account Has Been Approved
Body: Your account has been approved and is now active. 
       You can now access the system with your credentials.
```

When user is rejected:
```
Subject: Your Account Application Status
Body: Unfortunately, your account application was rejected for the following reason:
      {rejection_reason}
      
      Please contact support for more information.
```

## 🧪 Testing Endpoints

### Test Approve User
```bash
curl -X PUT http://localhost:8081/users/2/approve \
  -H "Content-Type: application/json" \
  -d '{
    "adminId": 1,
    "notes": "Approved after verification"
  }'
```

### Test Reject User
```bash
curl -X PUT http://localhost:8081/users/3/reject \
  -H "Content-Type: application/json" \
  -d '{
    "adminId": 1,
    "reason": "Does not meet criteria",
    "emailNotification": true
  }'
```

## 📱 Frontend Integration (Already Done)

The frontend is ready to call these endpoints. Update `PendingUsers.jsx` to call:

```javascript
// In handleConfirmAction function
if (actionType === 'approve') {
    await approveUser(selectedUser.userId, reason);
} else if (actionType === 'reject') {
    await rejectUser(selectedUser.userId, reason);
}
```

Add API functions to `src/axios/user_api.js`:
```javascript
export const approveUser = async (userId, adminId, notes) => {
    const response = await api.put(`/users/${userId}/approve`, {
        adminId,
        notes
    });
    return response;
};

export const rejectUser = async (userId, adminId, reason) => {
    const response = await api.put(`/users/${userId}/reject`, {
        adminId,
        reason,
        emailNotification: true
    });
    return response;
};
```

## 📋 Implementation Timeline

1. **Phase 1**: Create DTO classes
2. **Phase 2**: Update User model (if needed)
3. **Phase 3**: Implement approve/reject endpoints
4. **Phase 4**: Add email notifications
5. **Phase 5**: Update frontend to call new endpoints
6. **Phase 6**: Test and validate
7. **Phase 7**: Deploy to production

## ✨ Bonus Features

- Add batch approval/rejection
- Add approval workflow states (REVIEWING, UNDER_VERIFICATION, etc.)
- Add comments/notes on rejections
- Add SLA tracking (time to approve/reject)
- Add admin dashboard statistics
- Add user appeal mechanism
- Add approval analytics/reports

---

**Status**: Awaiting backend implementation
**Frontend**: ✅ Complete and ready
**Backend**: ⏳ Pending implementation
