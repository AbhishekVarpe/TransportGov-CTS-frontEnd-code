# CitizenDocumentUpload.jsx - Change Log

## Overview
Updated CitizenDocumentUpload component to integrate with your existing backend CitizenDocumentController and CitizenDocumentService.

---

## Detailed Changes

### 1. Imports
**Added:** Redux useSelector import to access user from store
```javascript
import { useSelector } from 'react-redux';
```

---

### 2. Component State
**Added:** `citizenId` state variable
```javascript
const [citizenId, setCitizenId] = useState(null);
const { user } = useSelector((state) => state.auth);
```

---

### 3. useEffect Hook - Citizen ID Initialization
**CHANGED FROM:**
```javascript
useEffect(() => {
  fetchDocuments();
}, []);
```

**CHANGED TO:**
```javascript
useEffect(() => {
  const getCitizenId = async () => {
    try {
      let id = localStorage.getItem('citizenId');
      if (!id && user?.id) {
        id = user.id;
        localStorage.setItem('citizenId', id);
      }
      if (id) {
        setCitizenId(id);
        fetchDocuments(id);
      } else {
        toast.error('Unable to identify citizen. Please login again.');
      }
    } catch (error) {
      console.error('Error getting citizen ID:', error);
      toast.error('Failed to initialize document upload');
    }
  };
  getCitizenId();
}, [user]);
```

**Why:** Your API requires `citizenId` parameter. Must get it from localStorage or Redux store.

---

### 4. fetchDocuments() Function
**CHANGED FROM:**
```javascript
const fetchDocuments = async () => {
  setLoading(true);
  try {
    const response = await api.get('/citizen/documents');
    setDocuments(response.data || []);
  } catch (error) {
    console.error('Error fetching documents:', error);
    toast.error('Failed to load documents');
  } finally {
    setLoading(false);
  }
};
```

**CHANGED TO:**
```javascript
const fetchDocuments = async (id) => {
  if (!id) return;
  
  setLoading(true);
  try {
    const response = await api.get(`http://localhost:8081/api/citizen-documents/citizen/${id}`);
    setDocuments(response.data || []);
  } catch (error) {
    console.error('Error fetching documents:', error);
    toast.error('Failed to load documents');
  } finally {
    setLoading(false);
  }
};
```

**Changes:**
- ✅ Now requires `id` parameter
- ✅ Uses full URL with port 8081
- ✅ Uses correct endpoint: `/api/citizen-documents/citizen/{citizenId}`

---

### 5. handleUpload() Function
**CHANGED FROM:**
```javascript
const response = await api.post('/citizen/documents/upload', formData, {
  headers: {
    'Content-Type': 'multipart/form-data'
  }
});

formData.append('documentType', documentType);
formData.append('description', description);
```

**CHANGED TO:**
```javascript
const response = await api.post(
  `http://localhost:8081/api/citizen-documents/upload?citizenId=${citizenId}&docType=${documentType}`,
  formData,
  {
    headers: {
      'Content-Type': 'multipart/form-data'
    }
  }
);

formData.append('docType', documentType);  // Changed from 'documentType'
// Removed: description field (not used by backend)

// Added: File input reset
const fileInput = document.getElementById('fileInput');
if (fileInput) fileInput.value = '';

fetchDocuments(citizenId);  // Pass citizenId parameter
```

**Changes:**
- ✅ Uses full URL with port 8081
- ✅ Passes `citizenId` and `docType` as query parameters
- ✅ Changed form field from `documentType` → `docType` (backend parameter name)
- ✅ Removed `description` field (backend doesn't use it)
- ✅ Added file input reset
- ✅ Passes citizenId to fetchDocuments()

---

### 6. handleDelete() Function
**CHANGED FROM:**
```javascript
await api.delete(`/citizen/documents/${documentId}`);
```

**CHANGED TO:**
```javascript
await api.delete(`http://localhost:8081/api/citizen-documents/${documentId}`);
```

**Changes:**
- ✅ Uses full URL with port 8081
- ✅ Passes citizenId to fetchDocuments()

---

### 7. handleDownload() Function
**COMPLETELY CHANGED:**

**OLD:**
```javascript
const handleDownload = async (documentId) => {
  try {
    const response = await api.get(`/citizen/documents/${documentId}/download`, {
      responseType: 'blob'
    });
    
    const url = window.URL.createObjectURL(new Blob([response.data]));
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `document-${documentId}.pdf`);
    document.body.appendChild(link);
    link.click();
    link.parentElement.removeChild(link);
    
    toast.success('Document downloaded');
  } catch (error) {
    console.error('Error downloading document:', error);
    toast.error('Failed to download document');
  }
};
```

**NEW:**
```javascript
const handleDownload = async (doc) => {
  try {
    if (doc.fileURI) {
      window.open(doc.fileURI, '_blank');
      toast.success('Document download started');
    } else {
      toast.error('File URI not available');
    }
  } catch (error) {
    console.error('Error downloading document:', error);
    toast.error('Failed to download document');
  }
};
```

**Why Changed:**
- Your backend returns `fileURI` in the response (e.g., "uploads/1234567890_file.pdf")
- No need for API call - just open the file directly
- Much simpler and faster
- Pass entire `doc` object instead of just `documentId`

---

### 8. getStatusBadge() Function
**CHANGED FROM:**
```javascript
const getStatusBadge = (status) => {
  switch (status) {
    case 'APPROVED':
      return <span className="status-badge approved"><FaCheckCircle /> Approved</span>;
    case 'REJECTED':
      return <span className="status-badge rejected"><FaTimesCircle /> Rejected</span>;
    case 'PENDING':
      return <span className="status-badge pending"><FaClock /> Pending Review</span>;
    default:
      return <span className="status-badge pending"><FaClock /> Processing</span>;
  }
};
```

**CHANGED TO:**
```javascript
const getStatusBadge = (status) => {
  switch (status) {
    case 'VERIFIED':
    case 'APPROVED':
      return <span className="status-badge approved"><FaCheckCircle /> Verified</span>;
    case 'REJECTED':
      return <span className="status-badge rejected"><FaTimesCircle /> Rejected</span>;
    case 'PENDING':
    case 'UNVERIFIED':
      return <span className="status-badge pending"><FaClock /> Pending</span>;
    default:
      return <span className="status-badge pending"><FaClock /> {status}</span>;
  }
};
```

**Changes:**
- ✅ Added `VERIFIED` case (your backend enum)
- ✅ Added `UNVERIFIED` case (alternative enum value)
- ✅ Changed "Pending Review" → "Pending"
- ✅ Changed "Processing" → shows actual status

---

### 9. Document List Rendering
**CHANGED FROM:**
```javascript
{documents.map(doc => (
  <div key={doc.id} className="document-card">
    <h4 className="document-type">{doc.documentType}</h4>
    <p className="document-uploaded">
      Uploaded: {new Date(doc.uploadedDate).toLocaleDateString()}
    </p>
    {doc.description && (
      <p className="document-description">{doc.description}</p>
    )}
    {doc.rejectionReason && (
      <div className="rejection-reason">
        <strong>Rejection Reason:</strong>
        <p>{doc.rejectionReason}</p>
      </div>
    )}
    <button onClick={() => handleDownload(doc.id)}>...</button>
    {doc.verificationStatus !== 'APPROVED' && (
      <button onClick={() => handleDelete(doc.id)}>...</button>
    )}
  </div>
))}
```

**CHANGED TO:**
```javascript
{documents.map(doc => (
  <div key={doc.documentId} className="document-card">
    <h4 className="document-type">{doc.docType}</h4>
    <p className="document-uploaded">
      Uploaded: {new Date(doc.uploadedDate).toLocaleDateString()}
    </p>
    {/* Removed: description and rejectionReason (not in response) */}
    <button onClick={() => handleDownload(doc)}>...</button>
    {doc.verificationStatus !== 'VERIFIED' && doc.verificationStatus !== 'APPROVED' && (
      <button onClick={() => handleDelete(doc.documentId)}>...</button>
    )}
  </div>
))}
```

**Changes:**
- ✅ Changed `key={doc.id}` → `key={doc.documentId}`
- ✅ Changed `{doc.documentType}` → `{doc.docType}`
- ✅ Removed description rendering (not in backend response)
- ✅ Removed rejectionReason rendering (not in backend response)
- ✅ Pass entire `doc` object to handleDownload()
- ✅ Changed `doc.id` → `doc.documentId` in delete
- ✅ Added check for `VERIFIED` status (backend enum)

---

### 10. Refresh Button
**CHANGED FROM:**
```javascript
<button className="refresh-btn" onClick={fetchDocuments} disabled={loading}>
```

**CHANGED TO:**
```javascript
<button className="refresh-btn" onClick={() => fetchDocuments(citizenId)} disabled={loading}>
```

**Changes:**
- ✅ Now passes `citizenId` parameter to fetchDocuments()

---

## Additional Updates: authSlice.js

### Redux Store Update
**Added to loginUser.fulfilled:**
```javascript
localStorage.setItem('citizenId', action.payload.user.id);
localStorage.setItem('phone', action.payload.user.phone);
```

**Added to logout:**
```javascript
localStorage.removeItem('citizenId');
localStorage.removeItem('phone');
```

**Enhanced loginUser extraction:**
```javascript
const userId = data.id || data.sub || data.userId || data.citizenId;
```

---

## Summary of Key Changes

| Component | Change | Reason |
|-----------|--------|--------|
| State | Added `citizenId` | Backend requires citizenId parameter |
| useEffect | Gets citizenId from localStorage/Redux | Initialize component with user ID |
| fetchDocuments | Now takes `id` parameter | Calls `/citizen/{citizenId}` endpoint |
| handleUpload | Query params for citizenId & docType | Backend requires URL parameters |
| handleUpload | Form field: docType (not documentType) | Backend parameter name |
| handleDownload | Opens fileURI directly | No download endpoint needed |
| Download | Pass doc object not documentId | Need fileURI from response |
| Status Badge | Added VERIFIED case | Backend enum value |
| Document fields | Use docType, documentId | Match backend response fields |
| Refresh button | Pass citizenId | fetchDocuments needs parameter |
| Redux | Store citizenId in localStorage | For persistent access |

---

## Testing Checklist

✅ CitizenDocumentUpload.jsx updated with correct API endpoints
✅ Field names match backend response (docType, documentId, fileURI, etc.)
✅ CitizenId properly extracted and passed to all API calls
✅ Upload form data uses correct parameter names
✅ Download uses fileURI directly
✅ Status badge handles VERIFIED and PENDING states
✅ Redux authSlice stores citizenId in localStorage
✅ Error handling for missing citizenId
✅ File input properly reset after upload
✅ All API calls use http://localhost:8081 with port

