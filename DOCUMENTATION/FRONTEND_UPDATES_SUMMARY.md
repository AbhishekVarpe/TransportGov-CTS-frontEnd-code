# Frontend Updates for Document Upload - Summary

## Changes Made to CitizenDocumentUpload.jsx

### 1. **API Endpoint Updates**
Updated all API calls to use the correct backend endpoints (port 8081) and field names from your CitizenDocumentService:

| Action | Old Endpoint | New Endpoint |
|--------|-------------|-------------|
| Fetch Documents | `/citizen/documents` | `http://localhost:8081/api/citizen-documents/citizen/{citizenId}` |
| Upload Document | `/citizen/documents/upload` | `http://localhost:8081/api/citizen-documents/upload?citizenId={citizenId}&docType={documentType}` |
| Delete Document | `/citizen/documents/{id}` | `http://localhost:8081/api/citizen-documents/{documentId}` |
| Download Document | `/citizen/documents/{id}/download` | Direct file URI from response |

### 2. **Response Field Name Mapping**
Updated component to use correct field names from your `CitizenDocumentResponse`:

| Old Field Name | New Field Name | Source |
|----------------|----------------|--------|
| `id` | `documentId` | CitizenDocumentResponse.documentId |
| `documentType` | `docType` | CitizenDocumentResponse.docType |
| `uploadedDate` | `uploadedDate` | CitizenDocumentResponse.uploadedDate |
| `verificationStatus` | `verificationStatus` | CitizenDocumentResponse.verificationStatus |
| N/A | `fileURI` | CitizenDocumentResponse.fileURI |
| N/A | `citizenId` | CitizenDocumentResponse.citizenId |

### 3. **Upload Form Data**
Changed form data parameters to match backend expectations:

```javascript
// OLD
formData.append('documentType', documentType);
formData.append('description', description);

// NEW
formData.append('docType', documentType);  // Matches @RequestParam String docType
```

### 4. **Download Functionality**
Updated download to use the file URI directly instead of making a separate API call:

```javascript
// OLD: Made API call to download endpoint
const response = await api.get(`/citizen/documents/${documentId}/download`, {
  responseType: 'blob'
});

// NEW: Opens file URI in new tab
if (doc.fileURI) {
  window.open(doc.fileURI, '_blank');
  toast.success('Document download started');
}
```

### 5. **Citizen ID Management**
Enhanced citizen ID extraction and storage:

- First tries to get from `localStorage.citizenId`
- Falls back to `user.id` from Redux store
- Stores in localStorage for future use
- Passes to all API calls as parameter

### 6. **Status Badge Updates**
Updated status display to handle backend enum values:

```javascript
case 'VERIFIED':        // Backend status value
case 'APPROVED':        // Alternative status value
case 'PENDING':         // Backend status value
case 'UNVERIFIED':      // Alternative status value
case 'REJECTED':        // Backend status value
```

### 7. **Redux Auth Slice Updates**
Updated `authSlice.js` to store citizen ID from JWT token:

```javascript
// Extracts citizenId from decoded JWT and stores in localStorage
localStorage.setItem('citizenId', action.payload.user.id);
localStorage.setItem('phone', action.payload.user.phone);
```

### 8. **File Input Reset**
Added proper file input reset after successful upload:

```javascript
const fileInput = document.getElementById('fileInput');
if (fileInput) fileInput.value = '';
```

## Backend Integration Points

Your CitizenDocumentController expects:

1. **POST /api/citizen-documents/upload**
   - Query Parameters: `citizenId`, `docType`
   - Body: Form data with `file`
   - Security: @PreAuthorize("hasRole('CITIZEN_PASSENGER')")

2. **GET /api/citizen-documents/citizen/{citizenId}**
   - Returns: List<CitizenDocumentResponse>

3. **DELETE /api/citizen-documents/{documentId}**
   - Deletes document (if not VERIFIED/APPROVED)

4. **GET /api/citizen-documents/{documentId}**
   - Returns: CitizenDocumentResponse

## Testing Checklist

- [ ] Login as citizen (should store citizenId in localStorage)
- [ ] Navigate to Document Upload page
- [ ] Select a valid file (PDF, DOC, DOCX, JPG, PNG, max 5MB)
- [ ] Select document type
- [ ] Click Upload - should see success toast
- [ ] New document appears in list with PENDING status
- [ ] Download button opens file in new tab
- [ ] Delete button removes document (if not VERIFIED/APPROVED)
- [ ] Refresh button reloads document list
- [ ] Status badge shows correct status (PENDING, VERIFIED, REJECTED)

## API Gateway Configuration

Make sure your API Gateway on port 8081 is configured to forward requests to:
- `/api/citizen-documents/**` → CitizenDocumentService backend

## Environment Variables

If you want to make the API URL configurable, update axios.config.js:

```javascript
const baseURL = import.meta.env.VITE_API_URL || 'http://localhost:8081';
```

Then create `.env` file:
```
VITE_API_URL=http://localhost:8081
```
