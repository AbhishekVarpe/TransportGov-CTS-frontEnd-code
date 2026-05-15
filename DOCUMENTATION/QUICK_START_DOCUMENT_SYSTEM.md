# Citizen Signup, Login & Document System - Quick Summary

## ✅ What's Done

### 1. CITIZEN SIGNUP & LOGIN (COMPLETED)
**Signup Flow:**
- Route: `/signup-selection` → Choose "Citizen" → `/citizen-signup`
- Citizens sign up with: Name, Email, Phone, Password, DOB, Gender, Address
- Backend auto-assigns CITIZEN_PASSENGER role (no role selection)
- Fixes "Invalid user role" error

**Login:**
- Route: `/login`
- Login with Phone + Password
- Auto-redirects to CitizenDashboard

---

### 2. CITIZEN DOCUMENT UPLOAD (COMPLETED)

**How to Upload:**
1. Login as Citizen
2. Go to CitizenDashboard
3. Click "Documents" tab
4. Fill form:
   - Select Document Type (Identity, Address, Qualification, Experience, Other)
   - Add Description (optional)
   - Select File (PDF/Word/JPG/PNG, max 5MB)
   - Click "Upload Document"

**Your Uploaded Documents:**
- List shows all documents
- Status: ⏳ Pending → ✅ Approved → ❌ Rejected
- Can download approved docs
- Can delete pending/rejected docs
- If rejected, shows rejection reason

---

### 3. ADMINISTRATOR DOCUMENT VERIFICATION (COMPLETED)

**How to Verify:**
1. Login as Administrator
2. Navigate to `/admin/documents/verify`
3. Dashboard shows:
   - **Left Panel:** List of documents
   - **Right Panel:** Document details

**Verification Steps:**
1. Filter by Status (Pending, Approved, Rejected)
2. Search by Citizen Name/Email (optional)
3. Click document to view details
4. Review:
   - Citizen information
   - Document preview
   - Uploaded description
5. Action (if Pending):
   - Add optional comment
   - Click "Approve" ✅ or "Reject" ❌
   - If Reject: Enter rejection reason

**After Verification:**
- Citizen receives notification
- Document status updated
- If rejected: Citizen can reupload

---

## 📊 Document Status Flow

```
CITIZEN UPLOADS
    ↓
Status: PENDING ⏳
    ↓
ADMINISTRATOR REVIEWS
    ↓
        ↙           ↘
    APPROVE       REJECT
      ↓              ↓
    APPROVED ✅    REJECTED ❌
      ↓              ↓
   DONE         Citizen Can Reupload
```

---

## 🗂️ Supported Document Types

| Type | What It Is |
|------|-----------|
| **IDENTITY_PROOF** | Aadhar, PAN, Passport |
| **ADDRESS_PROOF** | Utility Bill, Lease Agreement |
| **QUALIFICATION** | Educational Certificates |
| **EXPERIENCE_LETTER** | Work Experience Documents |
| **OTHER** | Any Supporting Documents |

---

## 📋 File Requirements

- **Format:** PDF, Word (.doc, .docx), JPG, PNG
- **Maximum Size:** 5MB
- **Minimum:** At least 1 file to upload

---

## 🔐 Role-Based Access

### Citizens Can:
✅ Upload documents
✅ View own documents
✅ See verification status
✅ Download approved documents
✅ Delete pending/rejected documents
✅ Reupload after rejection

### Administrators Can:
✅ View all pending documents
✅ Filter by status
✅ Search by citizen details
✅ View document preview
✅ Approve documents
✅ Reject documents with reason
✅ Add verification comments

---

## 📱 Routes Summary

| Route | Who | Purpose |
|-------|-----|---------|
| `/signup-selection` | Everyone | Choose Citizen or Staff |
| `/citizen-signup` | Everyone | Citizen registration |
| `/signup` | Everyone | Staff/Admin registration |
| `/login` | Everyone | Login to dashboard |
| Dashboard → Documents Tab | Citizen | Upload documents |
| `/admin/documents/verify` | Admin | Verify documents |

---

## ⚙️ Backend Integration Checklist

For backend team to implement:

**API Endpoints Needed:**

✅ `POST /citizen/documents/upload` - Upload file
✅ `GET /citizen/documents` - Get my documents
✅ `GET /citizen/documents/{id}/download` - Download document
✅ `DELETE /citizen/documents/{id}` - Delete document

✅ `GET /admin/documents/verify` - Get pending documents
✅ `GET /admin/documents/{id}` - Get document details
✅ `POST /admin/documents/{id}/approve` - Approve
✅ `POST /admin/documents/{id}/reject` - Reject

**Database Needed:**

✅ Document table with fields:
   - id, citizenId, documentType, fileUrl
   - uploadedDate, verificationStatus
   - rejectionReason, verificationComment
   - verifiedBy, verifiedDate

✅ Enums:
   - DocumentType: IDENTITY_PROOF, ADDRESS_PROOF, QUALIFICATION, EXPERIENCE_LETTER, OTHER
   - VerificationStatus: PENDING, APPROVED, REJECTED

---

## 🎯 Current Status

✅ Frontend Complete
  - Citizen signup form
  - Citizen login
  - Document upload interface
  - Administrator verification dashboard
  - All UI/UX done
  - Styling complete
  - Form validation working

⏳ Waiting for Backend
  - Document endpoints
  - File storage
  - Database tables
  - Notification system

---

## 💬 Questions?

All files are ready. Just implement the backend APIs listed above and integrate with frontend!
