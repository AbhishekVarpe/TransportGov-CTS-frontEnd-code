# System Architecture & Visual Guide

## 🏗️ Complete System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    CTS TRANSPO GOV                          │
│            Citizen Registration & Document System           │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                    CITIZEN FLOW                             │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  1. SIGNUP (First Time)                                    │
│     ┌──────────────────────────────────────┐               │
│     │  Visit /signup-selection              │               │
│     │  Click "Continue as Citizen"          │               │
│     │  Go to /citizen-signup                │               │
│     │  Fill Form:                           │               │
│     │  - Name, Email, Phone                 │               │
│     │  - Password (8+ chars)                │               │
│     │  - DOB, Gender, Address               │               │
│     │  Submit → Backend assigns role        │               │
│     └──────────────────────────────────────┘               │
│                     ↓                                       │
│  2. LOGIN (Every Visit)                                    │
│     ┌──────────────────────────────────────┐               │
│     │  Visit /login                         │               │
│     │  Enter Phone + Password               │               │
│     │  Click Login                          │               │
│     │  Auto-redirects to Dashboard          │               │
│     └──────────────────────────────────────┘               │
│                     ↓                                       │
│  3. UPLOAD DOCUMENTS                                       │
│     ┌──────────────────────────────────────┐               │
│     │  Dashboard → Documents Tab            │               │
│     │  Click "Upload New Document"          │               │
│     │  Select Document Type                 │               │
│     │  Add Description (optional)           │               │
│     │  Choose File (PDF/Word/JPG/PNG)       │               │
│     │  Click Upload                         │               │
│     │  See Success Message                  │               │
│     │  Document Added to List               │               │
│     └──────────────────────────────────────┘               │
│                     ↓                                       │
│  4. TRACK STATUS                                           │
│     ┌──────────────────────────────────────┐               │
│     │  Refresh Documents Tab                │               │
│     │  See Status: ⏳ Pending                │               │
│     │          ✅ Approved                 │               │
│     │          ❌ Rejected                 │               │
│     │  Can Download Approved Docs           │               │
│     │  See Rejection Reason if Rejected     │               │
│     │  Can Reupload if Rejected             │               │
│     └──────────────────────────────────────┘               │
│                                                             │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                ADMINISTRATOR FLOW                           │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  1. LOGIN & NAVIGATE                                       │
│     ┌──────────────────────────────────────┐               │
│     │  Login as Administrator               │               │
│     │  Go to /admin/documents/verify        │               │
│     │  Verification Dashboard Loads         │               │
│     └──────────────────────────────────────┘               │
│                     ↓                                       │
│  2. FILTER & SEARCH                                        │
│     ┌──────────────────────────────────────┐               │
│     │  Filter Options:                      │               │
│     │  - Pending Review (default)           │               │
│     │  - Approved                           │               │
│     │  - Rejected                           │               │
│     │  - All Documents                      │               │
│     │                                       │               │
│     │  Search:                              │               │
│     │  - By Citizen Name                    │               │
│     │  - By Email                           │               │
│     │  Click Search                         │               │
│     └──────────────────────────────────────┘               │
│                     ↓                                       │
│  3. VIEW DOCUMENT                                          │
│     ┌──────────────────────────────────────┐               │
│     │  Left Panel (Documents List)          │               │
│     │  - Shows all matching docs            │               │
│     │  - Shows citizen name + date          │               │
│     │  - Shows current status               │               │
│     │  Click document to view               │               │
│     │                                       │               │
│     │  Right Panel (Details)                │               │
│     │  - Citizen Info                       │               │
│     │  - Document Type                      │               │
│     │  - Upload Date                        │               │
│     │  - Description (if provided)          │               │
│     │  - Document Preview                   │               │
│     └──────────────────────────────────────┘               │
│                     ↓                                       │
│  4. VERIFY (IF PENDING)                                    │
│     ┌──────────────────────────────────────┐               │
│     │  Review document preview              │               │
│     │  Read citizen description             │               │
│     │  Add optional comment                 │               │
│     │  Decision:                            │               │
│     │                                       │               │
│     │  APPROVE ✅                           │               │
│     │  - Click Approve button               │               │
│     │  - Comment saved (if added)           │               │
│     │  - Status → APPROVED                  │               │
│     │  - Citizen notified                   │               │
│     │                                       │               │
│     │  REJECT ❌                            │               │
│     │  - Click Reject button                │               │
│     │  - Enter rejection reason (required)  │               │
│     │  - Status → REJECTED                  │               │
│     │  - Citizen notified with reason       │               │
│     │  - Citizen can reupload               │               │
│     └──────────────────────────────────────┘               │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

---

## 📊 Document Verification Workflow Diagram

```
CITIZEN SIDE                          BACKEND                        ADMIN SIDE
─────────────────────────────────────────────────────────────────────────────────

1. UPLOAD PHASE
  Fills form
      ↓
  Selects file
      ↓
  Clicks Upload                     Validates file
         ─────────────────────→      Stores document
         ←────────────────────       Sets PENDING status
  Success toast                      Links to citizen
      ↓
  Document appears
  in Documents list
  (Status: ⏳ PENDING)
                                                                2. REVIEW PHASE
                                                                   ↓
                                                                Admin sees doc
                                                                in dashboard
                                                                   ↓
                                                                Clicks document
                                                                   ↓
                                                                Views preview
                                                                & details
                                                                   ↓
3. DECISION PHASE
                                                                Reads description
                                                                   ↓
                                                                Decides:

                                            If Approve ✅
                                                ↓
                                            Clicks Approve
                                                ↓
                                            Comment saved
                                                ↓
                                            Status → APPROVED
                                                ↓
  Sees Status:                                 ↓
  ✅ APPROVED             ←────────────────────
      ↓
  Can Download            Notification sent
      ↓
  Success!

                                            If Reject ❌
                                                ↓
                                            Clicks Reject
                                                ↓
                                            Enters reason
                                                ↓
                                            Status → REJECTED
                                                ↓
  Sees Status:                                 ↓
  ❌ REJECTED             ←────────────────────
      ↓
  Sees reason             Notification sent
      ↓                   with reason
  Can Reupload
      ↓
  Starts from 1.
```

---

## 🎨 UI Components Hierarchy

```
CTS-TranspoGovFrontend/
│
├── src/pages/
│   ├── features/
│   │   ├── authentication/
│   │   │   ├── CitizenDocumentUpload.jsx        ← NEW
│   │   │   ├── CitizenDocumentUpload.css        ← NEW
│   │   │   ├── CitizenSignUp.jsx                 (modified)
│   │   │   ├── SignUp.jsx                        (modified)
│   │   │   └── Login.jsx                         (modified)
│   │   │
│   │   └── audits/
│   │       ├── AdminDocumentVerification.jsx    ← NEW
│   │       └── AdminDocumentVerification.css    ← NEW
│   │
│   ├── dashboards/
│   │   └── CitizenDashboard.jsx                 (modified)
│   │
│   └── Home.jsx
│
├── src/components/
│   └── RoleDropdown.jsx                         (modified)
│
└── App.jsx                                       (modified)
```

---

## 🔄 Data Flow Diagram

```
CITIZEN UPLOADS DOCUMENT
    │
    ├─→ Frontend: CitizenDocumentUpload component
    │     │
    │     ├─→ Validates file (size, format)
    │     ├─→ Creates FormData with file + metadata
    │     └─→ POST to /citizen/documents/upload
    │
    ├─→ Backend: Receives upload
    │     │
    │     ├─→ Validates file again
    │     ├─→ Stores file in storage
    │     ├─→ Creates Document entity
    │     ├─→ Sets status = PENDING
    │     └─→ Returns success
    │
    └─→ Frontend: Shows success message
        │
        └─→ Document appears in list with PENDING status


ADMINISTRATOR VERIFIES DOCUMENT
    │
    ├─→ Frontend: AdminDocumentVerification component
    │     │
    │     ├─→ GET /admin/documents/verify (with filters)
    │     └─→ Displays documents list
    │
    ├─→ Admin clicks document
    │     │
    │     ├─→ GET /admin/documents/{id}
    │     └─→ Shows details & preview
    │
    ├─→ Admin reviews & decides
    │     │
    │     └─→ Clicks Approve or Reject
    │
    ├─→ Frontend: Sends decision to backend
    │     │
    │     ├─→ If Approve: POST /admin/documents/{id}/approve
    │     └─→ If Reject: POST /admin/documents/{id}/reject
    │
    ├─→ Backend: Updates document
    │     │
    │     ├─→ Updates status
    │     ├─→ Sets verified info
    │     ├─→ Saves comment/reason
    │     └─→ Sends notification to citizen
    │
    └─→ Frontend: Updates dashboard
        │
        ├─→ Shows new status
        └─→ Citizen can download/reupload


CITIZEN CHECKS STATUS
    │
    ├─→ Citizen Dashboard → Documents tab
    │     │
    │     ├─→ GET /citizen/documents
    │     └─→ Shows all documents
    │
    ├─→ For each document:
    │     │
    │     ├─→ If APPROVED ✅
    │     │    ├─→ Show "Download" button
    │     │    └─→ Show verification comment (if any)
    │     │
    │     ├─→ If REJECTED ❌
    │     │    ├─→ Show "Delete" button
    │     │    ├─→ Show rejection reason
    │     │    └─→ Can reupload
    │     │
    │     └─→ If PENDING ⏳
    │          ├─→ Show "Delete" button
    │          └─→ Show "Awaiting Review"
    │
    └─→ Citizen can download/reupload as needed
```

---

## 🗂️ Document Status Reference

```
┌─────────────────────────────────────────────────────────┐
│                PENDING ⏳                               │
├─────────────────────────────────────────────────────────┤
│ • Awaiting administrator review                         │
│ • Citizen can delete or reupload                        │
│ • Shows on admin dashboard                              │
│ • Admin can add comment when approving                  │
│ • Admin must give reason when rejecting                 │
└─────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────┐
│                APPROVED ✅                              │
├─────────────────────────────────────────────────────────┤
│ • Document verified and accepted                        │
│ • Citizen can download                                  │
│ • Cannot delete (locked)                                │
│ • Shows admin comment (if provided)                     │
│ • Shows verified date and admin name                    │
│ • Useful for citizen profile/compliance                 │
└─────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────┐
│                REJECTED ❌                              │
├─────────────────────────────────────────────────────────┤
│ • Document not accepted                                 │
│ • Shows rejection reason to citizen                     │
│ • Citizen must reupload with fixes                      │
│ • Can delete and try again                              │
│ • Helps citizen understand what's wrong                 │
└─────────────────────────────────────────────────────────┘
```

---

## 🚀 Quick Action Reference

### For Citizen:
1. **Upload**: Dashboard → Documents → Upload New Document
2. **Check Status**: Dashboard → Documents → View list
3. **Download**: Click document → Download button
4. **Reupload**: Delete rejected → Upload again

### For Administrator:
1. **Review**: /admin/documents/verify → Select document
2. **Approve**: View details → Add comment → Approve button
3. **Reject**: View details → Enter reason → Reject button
4. **Filter**: Use Status dropdown (Pending/Approved/Rejected)
5. **Search**: Enter name/email → Click Search

---

## 📈 Success Metrics

✅ Documents uploaded successfully
✅ Status visible to citizens in real-time
✅ Admins can review and verify documents
✅ Citizens get notified of decisions
✅ Rejected documents show clear reasons
✅ Citizens can reupload without losing data
✅ System is user-friendly and intuitive
