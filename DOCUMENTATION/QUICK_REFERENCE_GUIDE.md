# Citizen Dashboard - Quick Reference Guide

## Dashboard Tabs Overview

### 1. 📋 Book Ticket Tab
- Allows citizens to book new public transport tickets
- Form to enter travel details
- Real-time booking confirmation
- Displays booked ticket information

### 2. 🎫 My Tickets Tab
- View all previously booked tickets
- Quick access button to book new tickets
- Display ticket status (Pending, Confirmed, Cancelled, Expired)
- Action buttons for each ticket (View, Download, Cancel)

### 3. 📄 Documents Tab (NEW)
**Upload Documents:**
- Click "Upload New Document" section
- Select document type from dropdown:
  - Identity Proof (Aadhar/PAN/Passport)
  - Address Proof (Utility Bill/Lease)
  - Educational Qualification
  - Experience Letter
  - Other Documents

- Add optional description
- Select file (PDF, Word, JPG, PNG - Max 5MB)
- Click "Upload Document"

**View Documents:**
- All uploaded documents listed below
- See document status: ✅ Verified | ❌ Rejected | ⏱️ Pending
- Download documents
- Delete documents (if not verified)
- Automatic refresh after upload

### 4. 👤 Profile Tab (NEW)
**View Profile:**
- See personal information in read-only format
- Information displayed:
  - Full Name
  - Mobile Number
  - Email Address
  - Date of Birth
  - Street Address
  - City, State, Zip Code

**Edit Profile:**
- Click "Edit Profile" button
- Update any field as needed
- Required fields: Name, Phone
- Click "Save Changes" to update
- Click "Cancel" to discard changes
- Toast notification confirms save

---

## Data Flow

```
Login → Store User ID → Dashboard Loads
                          ↓
                    ↙         ↘        ↙         ↖
              Profile Tab   Documents Tab   Tickets Tab   Booking
                  ↓            ↓              ↓             ↓
            Fetch Profile  Fetch Docs    Fetch Tickets  Create Ticket
```

---

## Key Features

| Feature | Status | Details |
|---------|--------|---------|
| Upload Documents | ✅ Active | Multiple file formats supported |
| View Documents | ✅ Active | Lists all documents with status |
| Download Documents | ✅ Active | Click download button |
| Delete Documents | ✅ Active | Verified documents cannot be deleted |
| View Profile | ✅ Active | Read-only profile view |
| Edit Profile | ✅ Active | Update all profile fields |
| Save Profile | ✅ Active | Backend integration working |
| Notifications | ✅ Active | Toast alerts for all actions |
| Error Handling | ✅ Active | User-friendly error messages |

---

## How to Use - Step by Step

### Upload Your First Document
1. Navigate to **Documents Tab**
2. Click on upload section
3. Choose **Identity Proof** from Document Type dropdown
4. Click on file input area and select an image or PDF
5. Click **Upload Document**
6. See success message
7. Document appears in "Your Documents" section below

### Edit Your Profile
1. Navigate to **Profile Tab**
2. Click **Edit Profile** button
3. Update desired fields:
   - Name (required)
   - Phone (required)
   - Email
   - Address
   - City, State, Zip Code
   - Date of Birth
4. Click **Save Changes**
5. See confirmation message
6. Profile updated successfully

### Book a Ticket
1. Navigate to **Book Ticket Tab** OR click **+ Book New Ticket** from My Tickets
2. Fill in travel details:
   - From location
   - To location
   - Travel date
   - Number of passengers
3. Select passengers
4. Choose seat/berth
5. Select payment method
6. Click **Book Ticket**
7. Ticket appears in **My Tickets** tab

---

## Common Issues & Solutions

### Issue: "Unable to identify citizen" Error
**Solution:** 
- Log out and log in again
- Clear browser cache
- Check that citizenId is stored in localStorage

### Issue: Document Upload Fails
**Solution:**
- Check file size (max 5MB)
- Verify file format (PDF, Word, JPG, PNG)
- Ensure backend is running on port 8081
- Check network connection

### Issue: Profile Data Not Loading
**Solution:**
- Verify citizen ID is correctly stored
- Check backend API is accessible
- Try refreshing the page
- Clear localStorage and log in again

### Issue: Documents Not Appearing After Upload
**Solution:**
- Click Refresh button
- Wait a few seconds for document list to update
- Check console for API errors
- Verify backend API endpoint is correct

---

## Browser Compatibility

✅ Chrome/Chromium (v90+)
✅ Firefox (v88+)
✅ Safari (v14+)
✅ Edge (v90+)
✅ Mobile browsers

---

## Performance Notes

- Profile data is cached after first fetch
- Document list refreshes automatically after upload
- API requests use JWT token authentication
- Responsive design optimized for mobile devices

---

## Important Notes

1. **Always fill Name and Phone** - These are required fields in profile
2. **File Size Limit** - Max 5MB per document
3. **Allowed Formats** - PDF, Word (.doc, .docx), JPG, PNG
4. **Verified Documents** - Cannot be deleted once verified
5. **Session Timeout** - You'll be logged out after 30 minutes of inactivity

---

## Contact & Support

For issues or questions:
- Check the browser console (F12) for error messages
- Verify backend API is running
- Check network tab for failed API requests
- Contact system administrator

---

## Version Information

- Dashboard Version: 2.0
- Last Updated: May 2026
- Status: ✅ Production Ready
