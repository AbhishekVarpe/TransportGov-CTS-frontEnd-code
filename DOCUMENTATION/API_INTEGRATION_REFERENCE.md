# Document Upload API Integration Guide

## Quick Reference - Frontend & Backend Mapping

### Component: CitizenDocumentUpload.jsx

#### 1. Initial Load & Fetch Documents
```javascript
// Gets citizenId from localStorage or Redux
// Calls: GET http://localhost:8081/api/citizen-documents/citizen/{citizenId}
// Response: List<CitizenDocumentResponse>
```

**Expected Response Format:**
```json
[
  {
    "documentId": 1,
    "citizenId": 123,
    "docType": "IDENTITY_PROOF",
    "fileURI": "uploads/1234567890_file.pdf",
    "uploadedDate": "2024-05-11",
    "verificationStatus": "PENDING"
  }
]
```

---

#### 2. Upload Document
```javascript
// POST http://localhost:8081/api/citizen-documents/upload?citizenId={id}&docType={type}
// Content-Type: multipart/form-data
// Body: { file: MultipartFile }
```

**Frontend Call:**
```javascript
const formData = new FormData();
formData.append('file', selectedFile);
formData.append('docType', documentType);

await api.post(
  `http://localhost:8081/api/citizen-documents/upload?citizenId=${citizenId}&docType=${documentType}`,
  formData,
  { headers: { 'Content-Type': 'multipart/form-data' } }
);
```

**Expected Response:**
```json
{
  "documentId": 1,
  "citizenId": 123,
  "docType": "IDENTITY_PROOF",
  "fileURI": "uploads/1234567890_file.pdf",
  "uploadedDate": "2024-05-11",
  "verificationStatus": "PENDING"
}
```

**Backend Implementation** (Your Controller):
```java
@PostMapping("/upload")
@PreAuthorize("hasRole('CITIZEN_PASSENGER')")
public ResponseEntity<CitizenDocumentResponse> uploadDocument(
    @RequestParam Long citizenId,
    @RequestParam String docType,
    @RequestParam MultipartFile file) {
  
  CitizenDocumentResponse response = 
    citizenDocumentService.uploadDocument(citizenId, docType, file);
  return ResponseEntity.ok(response);
}
```

---

#### 3. Download Document
```javascript
// Frontend: Opens file directly using fileURI from response
if (doc.fileURI) {
  window.open(doc.fileURI, '_blank');  // Opens in new tab
}
```

**Note:** No API call needed - fileURI points directly to uploaded file location

---

#### 4. Delete Document
```javascript
// DELETE http://localhost:8081/api/citizen-documents/{documentId}
```

**Frontend Call:**
```javascript
await api.delete(`http://localhost:8081/api/citizen-documents/${documentId}`);
```

---

#### 5. Verify Document (Admin)
```javascript
// PUT http://localhost:8081/api/citizen-documents/verify/{documentId}
// Body: { verificationStatus: "VERIFIED" | "REJECTED" }
```

**Backend Implementation:**
```java
@PutMapping("/verify/{documentId}")
public CitizenDocumentResponse verify(
    @PathVariable Long documentId,
    @RequestBody CitizenDocumentVerifyRequest request) {
  return citizenDocumentService.verifyDocument(documentId, request);
}
```

---

### Data Models

#### CitizenDocumentResponse (Returned by API)
```javascript
{
  documentId: Long,        // Unique document ID
  citizenId: Long,         // Citizen who uploaded
  docType: String,         // Document type (IDENTITY_PROOF, ADDRESS_PROOF, etc.)
  fileURI: String,         // Path to uploaded file (e.g., "uploads/1234567890_file.pdf")
  uploadedDate: LocalDate, // Date of upload (e.g., "2024-05-11")
  verificationStatus: String  // PENDING, VERIFIED, REJECTED
}
```

#### CitizenDocumentRequest (Used for JSON Upload)
```javascript
{
  citizenId: Long,
  docType: String,
  fileUri: String  // Pre-uploaded file URI
}
```

#### CitizenDocumentVerifyRequest (Used for Verification)
```javascript
{
  verificationStatus: String  // VERIFIED or REJECTED
}
```

---

### Error Handling

**Upload Errors:**
- File size > 5MB: `toast.error('File size must be less than 5MB')`
- Invalid file type: `toast.error('Only PDF, Word, JPG, and PNG files are allowed')`
- Server error: `toast.error(error.response?.data?.message || 'Failed to upload document')`

**Fetch Errors:**
- Network error: `toast.error('Failed to load documents')`

**Delete Errors:**
- Verified/Approved document: Backend prevents deletion
- Network error: `toast.error('Failed to delete document')`

---

### Status Flow

```
Document Upload → PENDING → Admin Review → VERIFIED/REJECTED
```

**Frontend Status Display:**
- `VERIFIED` or `APPROVED` → Green checkmark
- `REJECTED` → Red X
- `PENDING` or `UNVERIFIED` → Yellow clock icon

---

### Security Features Implemented

1. **@PreAuthorize("hasRole('CITIZEN_PASSENGER')")** - Upload restricted to citizens
2. **CitizenId Validation** - Ensures citizen can only manage their documents
3. **File Type Validation** - Frontend: PDF, DOC, DOCX, JPG, PNG only
4. **File Size Limit** - Frontend: 5MB max
5. **Bearer Token** - Sent via Authorization header in axios interceptor

---

### LocalStorage Usage

**Key-Value Pairs Stored After Login:**
```javascript
localStorage.citizenId = "123"        // Citizen ID from JWT token
localStorage.phone = "9876543210"     // Phone number from login
localStorage.token = "jwt_token..."   // JWT token for API auth
localStorage.user = JSON.stringify({  // User object
  id: "123",
  role: "CITIZEN_PASSENGER",
  phone: "9876543210"
})
```

**Used For:**
- Quick access to citizenId without Redux re-render
- Persistent login across page refreshes
- Pre-filling phone in download notifications

---

### Testing Endpoints in Postman

#### Get All Documents by Citizen
```
GET http://localhost:8081/api/citizen-documents/citizen/123
Headers: Authorization: Bearer {token}
```

#### Upload Document
```
POST http://localhost:8081/api/citizen-documents/upload?citizenId=123&docType=IDENTITY_PROOF
Headers: Authorization: Bearer {token}
Body: form-data
  - file: [select file]
```

#### Verify Document (Admin)
```
PUT http://localhost:8081/api/citizen-documents/verify/1
Headers: Authorization: Bearer {token}
Body: raw JSON
{
  "verificationStatus": "VERIFIED"
}
```

#### Delete Document
```
DELETE http://localhost:8081/api/citizen-documents/1
Headers: Authorization: Bearer {token}
```

---

### Common Issues & Solutions

| Issue | Cause | Solution |
|-------|-------|----------|
| 400 Bad Request | CitizenId not passed | Check localStorage.citizenId exists |
| 401 Unauthorized | Token expired | User must login again |
| 403 Forbidden | User not CITIZEN_PASSENGER | Ensure user has correct role |
| 404 Not Found | Document doesn't exist | Verify documentId is correct |
| File URI path issues | Incorrect file path | Check uploads/ directory structure |
| Download doesn't work | fileURI is null | Backend must return valid fileURI |

