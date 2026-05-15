# Document Upload & Verification System

## Overview
Complete system for citizens to upload documents and administrators to verify them.

---

## 📋 CITIZEN SIGNUP & LOGIN FLOW

### ✅ Citizen Signup (COMPLETED)
**Route:** `/citizen-signup`
- Citizens sign up with basic information
- **NO role sent** - Backend auto-assigns `CITIZEN_PASSENGER`
- Data collected:
  - Name, Email, Phone (10 digits)
  - Password (8+ chars, uppercase, lowercase, number, special char)
  - Date of Birth, Gender, Address
  - Status: ACTIVE (auto-set)

### ✅ Citizen Login (COMPLETED)
**Route:** `/login`
- Phone number (10 digits) + Password
- Redirects to CitizenDashboard on success

---

## 📤 DOCUMENT UPLOAD SYSTEM

### For Citizens

#### Access Document Upload
1. Login as Citizen
2. Go to CitizenDashboard (automatic redirect)
3. Click "Documents" tab
4. Click "Upload New Document" section

#### Supported Document Types
```
1. IDENTITY_PROOF
   - Aadhar, PAN, Passport
   - Status: PENDING → APPROVED/REJECTED

2. ADDRESS_PROOF
   - Utility Bill, Lease Agreement
   - Status: PENDING → APPROVED/REJECTED

3. QUALIFICATION
   - Educational Certificates
   - Status: PENDING → APPROVED/REJECTED

4. EXPERIENCE_LETTER
   - Work experience document
   - Status: PENDING → APPROVED/REJECTED

5. OTHER
   - Any other supporting documents
   - Status: PENDING → APPROVED/REJECTED
```

#### Upload Process
1. **Select Document Type** - Choose from dropdown
2. **Add Description** (Optional) - Explain document
3. **Select File**
   - Formats: PDF, Word (.doc, .docx), JPG, PNG
   - Max Size: 5MB
   - Drag & drop or click to browse
4. **Click Upload**
   - Success toast shown
   - Document appears in "Your Documents" list

#### Document Status States
```
PENDING      → ⏳ Awaiting administrator review
APPROVED     → ✅ Document verified and accepted
REJECTED     → ❌ Document not accepted (reason provided)
```

#### View Uploaded Documents
- List shows all uploaded documents
- Shows upload date and verification status
- Can download approved documents
- Can delete non-approved documents
- If rejected, shows rejection reason

### API Endpoints (Citizen)

**Upload Document**
```
POST /citizen/documents/upload
Headers: 
  - Content-Type: multipart/form-data
  - Authorization: Bearer {token}

Body:
  - file: File (pdf, doc, docx, jpg, png)
  - documentType: string (IDENTITY_PROOF, ADDRESS_PROOF, etc.)
  - description: string (optional)

Response:
{
  "id": "doc-123",
  "documentType": "IDENTITY_PROOF",
  "uploadedDate": "2024-05-09T10:30:00Z",
  "verificationStatus": "PENDING",
  "message": "Document uploaded successfully"
}
```

**Get Citizen's Documents**
```
GET /citizen/documents
Headers:
  - Authorization: Bearer {token}

Response:
[
  {
    "id": "doc-123",
    "documentType": "IDENTITY_PROOF",
    "uploadedDate": "2024-05-09T10:30:00Z",
    "verificationStatus": "PENDING",
    "description": "Aadhar card",
    "fileUrl": "https://..."
  }
]
```

**Download Document**
```
GET /citizen/documents/{documentId}/download
Headers:
  - Authorization: Bearer {token}

Response: Binary file
```

**Delete Document**
```
DELETE /citizen/documents/{documentId}
Headers:
  - Authorization: Bearer {token}

Response:
{
  "message": "Document deleted successfully"
}
```

---

## ✅ DOCUMENT VERIFICATION SYSTEM

### For Administrators

#### Access Verification Dashboard
1. Login as Administrator
2. Navigate to "/admin/documents/verify"
3. View pending documents

#### Verification Process

**Step 1: Filter Documents**
- PENDING REVIEW (default)
- APPROVED
- REJECTED
- ALL DOCUMENTS

**Step 2: Search Citizen**
- Search by citizen name or email
- Click Search button to apply filter

**Step 3: Select Document**
- Click on document in left panel
- View all citizen and document details

**Step 4: Review Document**
- View document preview/image
- Read citizen's description
- Check citizen information
- Analyze document details

**Step 5: Verify**
- Add optional comment/notes
- Click "Approve" or "Reject"

**Step 6: Approve Document**
- Click "Approve" button
- Optional comment saved
- Document status changes to APPROVED
- Citizen notified

**Step 7: Reject Document**
- Click "Reject" button
- Enter rejection reason (required)
- Document status changes to REJECTED
- Citizen notified with rejection reason

### Verification Dashboard Features

#### Left Panel - Documents List
- Shows all documents matching filter
- Displays:
  - Document type icon
  - Citizen name
  - Upload date
  - Current status (Pending/Approved/Rejected)
- Select to view details

#### Right Panel - Document Details
- **Citizen Information**
  - Name, Email, Phone
  
- **Document Information**
  - Type, Upload Date, Status
  - Description (if provided)
  - Rejection reason (if rejected)
  - Verification comment (if approved)

- **Document Preview**
  - Image/PDF display
  - "View Full Size" link

- **Verification Actions** (if PENDING)
  - Comment textarea (optional)
  - Approve button (green)
  - Reject button (red)

### API Endpoints (Administrator)

**Get Documents for Verification**
```
GET /admin/documents/verify?status=PENDING&search=john
Headers:
  - Authorization: Bearer {token}
  - Role: ADMINISTRATOR

Response:
[
  {
    "id": "doc-123",
    "citizenName": "John Doe",
    "citizenEmail": "john@example.com",
    "citizenPhone": "1234567890",
    "documentType": "IDENTITY_PROOF",
    "uploadedDate": "2024-05-09T10:30:00Z",
    "verificationStatus": "PENDING",
    "description": "Aadhar card",
    "fileUrl": "https://..."
  }
]
```

**Get Document Details**
```
GET /admin/documents/{documentId}
Headers:
  - Authorization: Bearer {token}
  - Role: ADMINISTRATOR

Response:
{
  "id": "doc-123",
  "citizenName": "John Doe",
  "citizenEmail": "john@example.com",
  "citizenPhone": "1234567890",
  "documentType": "IDENTITY_PROOF",
  "uploadedDate": "2024-05-09T10:30:00Z",
  "verificationStatus": "PENDING",
  "description": "Aadhar card",
  "fileUrl": "https://..."
}
```

**Approve Document**
```
POST /admin/documents/{documentId}/approve
Headers:
  - Authorization: Bearer {token}
  - Role: ADMINISTRATOR
  - Content-Type: application/json

Body:
{
  "comment": "Document looks good"
}

Response:
{
  "id": "doc-123",
  "verificationStatus": "APPROVED",
  "verificationComment": "Document looks good",
  "verifiedBy": "admin@example.com",
  "verifiedDate": "2024-05-09T11:00:00Z",
  "message": "Document approved successfully"
}
```

**Reject Document**
```
POST /admin/documents/{documentId}/reject
Headers:
  - Authorization: Bearer {token}
  - Role: ADMINISTRATOR
  - Content-Type: application/json

Body:
{
  "rejectionReason": "Image quality too low, please resubmit"
}

Response:
{
  "id": "doc-123",
  "verificationStatus": "REJECTED",
  "rejectionReason": "Image quality too low, please resubmit",
  "rejectedBy": "admin@example.com",
  "rejectedDate": "2024-05-09T11:00:00Z",
  "message": "Document rejected successfully"
}
```

---

## 🔄 Document Verification Workflow

```
CITIZEN UPLOADS DOCUMENT
        ↓
Document Status: PENDING
        ↓
ADMINISTRATOR REVIEWS
        ↓
    ↙       ↘
APPROVE    REJECT
   ↓          ↓
APPROVED   REJECTED
   ↓          ↓
CITIZEN NOTIFIED (with comment if any) → CITIZEN NOTIFIED (with rejection reason)
   ↓                                        ↓
Can Download                          Can Reupload or Edit
```

---

## 📁 Files Created/Modified

### Created Files
1. **`src/pages/features/authentication/CitizenDocumentUpload.jsx`**
   - Citizen document upload component
   - Document listing with status display
   - Download/Delete functionality

2. **`src/pages/features/authentication/CitizenDocumentUpload.css`**
   - Styling for citizen document upload

3. **`src/pages/features/audits/AdminDocumentVerification.jsx`**
   - Administrator verification dashboard
   - Document review interface
   - Approval/Rejection functionality

4. **`src/pages/features/audits/AdminDocumentVerification.css`**
   - Styling for admin verification dashboard

### Modified Files
1. **`src/pages/dashboards/CitizenDashboard.jsx`**
   - Added Documents tab
   - Imported CitizenDocumentUpload component

---

## 🎯 Key Features

### For Citizens
✅ Upload multiple document types
✅ Add descriptions to documents
✅ Track verification status
✅ Download approved documents
✅ Delete pending/rejected documents
✅ View rejection reasons
✅ Reupload after rejection

### For Administrators
✅ View pending documents
✅ Search by citizen name/email
✅ Filter by status (Pending/Approved/Rejected)
✅ View full citizen details
✅ Preview documents
✅ Add verification comments
✅ Approve or reject documents
✅ Provide rejection reasons

---

## ⚠️ Backend Requirements

For this system to work, backend must implement:

### 1. Document Upload Endpoint
```java
POST /auth/citizen/documents/upload
- Save file with unique ID
- Store document metadata
- Set status to PENDING
- Link to citizen user
```

### 2. Document Retrieval Endpoints
```java
GET /auth/citizen/documents              // Citizen's documents
GET /auth/admin/documents/verify          // Admin verification list
GET /auth/admin/documents/{id}            // Document details
GET /auth/admin/documents/{id}/download   // Download file
```

### 3. Document Verification Endpoints
```java
POST /auth/admin/documents/{id}/approve   // Approve
POST /auth/admin/documents/{id}/reject    // Reject
DELETE /auth/citizen/documents/{id}       // Delete document
```

### 4. Data Model
```java
Document Entity:
- id: Long
- citizen: Citizen (FK)
- documentType: DocumentType (enum)
- fileUrl: String
- uploadedDate: LocalDateTime
- description: String
- verificationStatus: VerificationStatus (enum: PENDING, APPROVED, REJECTED)
- rejectionReason: String
- verificationComment: String
- verifiedBy: User (admin)
- verifiedDate: LocalDateTime

DocumentType Enum:
- IDENTITY_PROOF
- ADDRESS_PROOF
- QUALIFICATION
- EXPERIENCE_LETTER
- OTHER

VerificationStatus Enum:
- PENDING
- APPROVED
- REJECTED
```

---

## 🚀 Implementation Complete

All frontend components are ready for integration with backend APIs.
Waiting for backend implementation of:
1. Document upload endpoint
2. Document retrieval endpoints
3. Document verification endpoints
4. Database entities and tables
