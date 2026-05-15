# 🎨 Citizen Dashboard - Visual Architecture Guide

## Dashboard Layout Structure

```
┌─────────────────────────────────────────────────────────────┐
│                    CITIZEN DASHBOARD                         │
│  Welcome, [User Name]!                            [🔔 Bell] │
│  Citizen Dashboard                                           │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│  Tab Navigation:                                             │
│  [Book Ticket] [My Tickets] [Documents] [Profile]           │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                    ACTIVE TAB CONTENT                        │
│                                                              │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  Tab Pane Content                                    │  │
│  │  - Dynamically changes based on selected tab        │  │
│  │  - Full-width responsive layout                     │  │
│  │  - Auto-loads related data                          │  │
│  └──────────────────────────────────────────────────────┘  │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

---

## Tab 1: Book Ticket

```
┌─────────────────────────────────────────────────────┐
│  📋 Book a New Ticket                               │
├─────────────────────────────────────────────────────┤
│                                                      │
│  From Location: [____________________]              │
│  To Location:   [____________________]              │
│  Travel Date:   [____________________]              │
│  Passengers:    [____________________]              │
│                                                      │
│  [Select Seats/Berths]                             │
│  [Select Passengers]                               │
│  [Select Payment Method]                           │
│                                                      │
│                          [Book Ticket Button]       │
│                                                      │
└─────────────────────────────────────────────────────┘
```

---

## Tab 2: My Tickets

```
┌─────────────────────────────────────────────────────┐
│  🎫 My Tickets                [+ Book New Ticket]   │
├─────────────────────────────────────────────────────┤
│                                                      │
│  ┌────────────────────────────────┐                 │
│  │ Ticket #001                    │                 │
│  │ Route: Delhi → Mumbai          │                 │
│  │ Date: 2026-05-15               │                 │
│  │ Status: ✅ CONFIRMED           │                 │
│  │ [View] [Download] [Cancel]     │                 │
│  └────────────────────────────────┘                 │
│                                                      │
│  ┌────────────────────────────────┐                 │
│  │ Ticket #002                    │                 │
│  │ Route: Bangalore → Chennai     │                 │
│  │ Date: 2026-05-20               │                 │
│  │ Status: ⏱️ PENDING_PAYMENT      │                 │
│  │ [View] [Download] [Cancel]     │                 │
│  └────────────────────────────────┘                 │
│                                                      │
└─────────────────────────────────────────────────────┘
```

---

## Tab 3: Documents ⭐ NEW

```
┌─────────────────────────────────────────────────────┐
│  📄 Document Management                             │
├──────────────────────┬────────────────────────────┤
│  UPLOAD SECTION      │  YOUR DOCUMENTS (2)        │
├──────────────────────┤                            │
│                      │  ┌──────────────────────┐  │
│ Upload New Document  │  │ 📋 IDENTITY_PROOF    │  │
│                      │  │ Uploaded: 2026-05-10 │  │
│ Document Type *      │  │ Status: ✅ VERIFIED  │  │
│ [Identity_Proof ▼]   │  │ [Download] [Delete]  │  │
│                      │  └──────────────────────┘  │
│ Description          │                            │
│ [____________]       │  ┌──────────────────────┐  │
│                      │  │ 📋 ADDRESS_PROOF     │  │
│ Select File *        │  │ Uploaded: 2026-05-12 │  │
│ [Choose file...▼]    │  │ Status: ⏱️ PENDING   │  │
│                      │  │ [Download] [Delete]  │  │
│ Allowed: PDF, Word   │  └──────────────────────┘  │
│ JPG, PNG (Max 5MB)   │                            │
│                      │  [🔄 Refresh]             │
│ [Upload Document]    │                            │
│                      │                            │
└──────────────────────┴────────────────────────────┘
```

### Document Type Options:
```
▼ Document Type *
  ✓ Identity Proof (Aadhar/PAN/Passport)
  • Address Proof (Utility Bill/Lease)
  • Educational Qualification
  • Experience Letter
  • Other Documents
```

### Verification Status Badges:
```
Status Badges:
├── ✅ VERIFIED   (Green badge - Can download only)
├── ⏱️  PENDING    (Yellow badge - Can delete)
├── ❌ REJECTED   (Red badge - Can delete)
└── ⏳ UNVERIFIED (Gray badge - Can delete)
```

---

## Tab 4: Profile ⭐ NEW

```
┌────────────────────────────────────────────────────┐
│ 👤 My Profile                  [Edit Profile ✏️]   │
├────────────────────────────────────────────────────┤
│                                                     │
│ PERSONAL INFORMATION                               │
│ ────────────────────────────────────────────────   │
│                                                     │
│  Full Name *              │  Mobile Number *       │
│  [John Doe]               │  [+91-9876543210]      │
│                           │                        │
│  Email                    │  Date of Birth         │
│  [john@email.com]         │  [1990-05-15]          │
│                                                     │
│ ────────────────────────────────────────────────   │
│ ADDRESS INFORMATION                                │
│ ────────────────────────────────────────────────   │
│                                                     │
│  Street Address                                    │
│  [123 Main Street, Apt 4B]                        │
│                                                     │
│  City            │  State         │  Zip Code      │
│  [New Delhi]     │  [Delhi]       │  [110001]      │
│                                                     │
│                                                     │
└────────────────────────────────────────────────────┘
```

### Profile Edit Mode:

```
┌────────────────────────────────────────────────────┐
│ 👤 My Profile                                      │
├────────────────────────────────────────────────────┤
│                                                     │
│ PERSONAL INFORMATION                               │
│                                                     │
│  Full Name *                                       │
│  [_________________________]  (input field)        │
│                                                     │
│  Mobile Number *                                   │
│  [_________________________]  (input field)        │
│                                                     │
│  ... (other editable fields)                       │
│                                                     │
│                                                     │
│           [💾 Save Changes]  [❌ Cancel]           │
│                                                     │
└────────────────────────────────────────────────────┘
```

---

## Notification System (Header)

```
┌──────────────────────────────────────────────────┐
│ Welcome, John Doe!                      [🔔]  🔴 │
│ Citizen Dashboard                                │
├──────────────────────────────────────────────────┤
│                    ↓ (click bell)                │
│  ┌─────────────────────────────┐                │
│  │  📬 Notifications           │                │
│  ├─────────────────────────────┤                │
│  │ • Document verified         │                │
│  │ • New offer: 20% discount   │                │
│  │ • Ticket booking confirmed  │                │
│  │ • New route available       │                │
│  ├─────────────────────────────┤                │
│  │ [View All]                  │                │
│  └─────────────────────────────┘                │
│                                                  │
└──────────────────────────────────────────────────┘

🔴 = Red alert dot (indicates unread notifications)
```

---

## Component Hierarchy

```
CitizenDashboard
├── Header
│   ├── Title: "Welcome, {user.name}!"
│   └── Notification Bell (with alert dot)
│       └── Notifications Component (popup)
│
├── Tab Navigation
│   ├── Nav.Item: "Book Ticket"
│   ├── Nav.Item: "My Tickets"
│   ├── Nav.Item: "Documents"  ⭐ NEW
│   └── Nav.Item: "Profile"    ⭐ NEW
│
└── Tab Content Panes
    ├── TabPane: Book Ticket
    │   └── BookTicketForm Component
    │
    ├── TabPane: My Tickets
    │   └── TicketList Component
    │
    ├── TabPane: Documents ⭐ NEW
    │   └── CitizenDocumentUpload Component
    │       ├── Upload Form
    │       └── Documents List
    │
    ├── TabPane: Profile ⭐ NEW
    │   └── ProfileDetails Component
    │       ├── Profile View
    │       └── Edit Mode
    │
    └── BookTicketModal (shared)
```

---

## Mobile Responsive Layout

### Mobile (< 768px):
```
┌─────────────────────┐
│  Welcome, John!  🔔 │
├─────────────────────┤
│ [Book] [Tickets]    │
│ [Docs] [Profile]    │
├─────────────────────┤
│                     │
│  Tab Content        │
│  (Full Width)       │
│                     │
├─────────────────────┤

Profile (Mobile):
┌─────────────────────┐
│ 👤 My Profile       │
│ [Edit Profile]      │
├─────────────────────┤
│ Full Name           │
│ [____________]      │
│                     │
│ Mobile Number       │
│ [____________]      │
│                     │
│ Email               │
│ [____________]      │
│ ... (stacked)       │
│                     │
└─────────────────────┘
```

---

## Data Flow Visualization

```
User Login
    │
    ↓
Store in localStorage:
├── token
├── citizenId
└── phone
    │
    ↓
Navigate to Dashboard
    │
    ├─────────────────────────────────┐
    │                                 │
    ↓                                 ↓
Profile Tab                    Documents Tab
    │                                 │
    ├─ GET /api/citizen/{id}          ├─ GET /api/citizen-documents/
    │   Fetch profile data            │   Fetch all documents
    │   Display in read-only          │   List with status
    │   Allow edit                    │
    │                                 ├─ POST /upload
    ├─ PUT /api/citizen/{id}          │   Upload new document
    │   Save changes                  │   Refresh list
    │   Update profile                │
    │                                 ├─ DELETE /{id}
    │                                 │   Delete document
    │                                 │   Refresh list
```

---

## Color Scheme

```
Primary Colors:
├── Purple: #667eea (Main accent)
├── Dark Purple: #5568d3 (Hover state)
└── Light Purple: rgba(102, 126, 234, 0.1) (Focus)

Status Colors:
├── ✅ Green: Success/Verified
├── ⏱️ Yellow: Pending/Warning
├── ❌ Red: Rejected/Error
└── ⏳ Gray: Unverified/Inactive

Backgrounds:
├── White: Cards and content
├── Light Gray: #f8f9fa (Inputs)
└── Dark Gray: #333-#999 (Text)
```

---

## Responsive Breakpoints

```
┌──────────┬──────────────┬───────────────────┐
│ Device   │ Breakpoint   │ Layout            │
├──────────┼──────────────┼───────────────────┤
│ Mobile   │ < 576px      │ 1 column, full    │
│ Tablet   │ 576-768px    │ 1-2 columns       │
│ Desktop  │ > 768px      │ Multi-column grid │
└──────────┴──────────────┴───────────────────┘
```

---

## Key Icons Used

```
👤 = Profile
📄 = Documents
🔔 = Notifications
🎫 = Tickets
📋 = Forms/Lists
💾 = Save
❌ = Cancel/Delete
✏️ = Edit
✅ = Verified/Success
⏱️ = Pending
❌ = Rejected/Error
🔄 = Refresh
📥 = Download
```

---

## End-to-End User Journey

```
1. USER LOGIN
   └─→ Credentials validated
       └─→ Token generated
           └─→ Stored in localStorage

2. NAVIGATE TO DASHBOARD
   └─→ CitizenDashboard loads
       └─→ Retrieve citizenId from localStorage
           └─→ Initialize default tab (My Tickets)

3. PROFILE TAB
   └─→ User clicks Profile tab
       └─→ ProfileDetails component loads
           └─→ Fetch profile data from backend
               └─→ Display in read-only mode
                   └─→ User can click Edit Profile
                       └─→ Form switches to edit mode
                           └─→ User updates fields
                               └─→ Click Save
                                   └─→ PUT request to backend
                                       └─→ Toast confirmation

4. DOCUMENTS TAB
   └─→ User clicks Documents tab
       └─→ CitizenDocumentUpload component loads
           └─→ Fetch documents list from backend
               └─→ Display in Documents list
                   └─→ User can:
                       ├─ Upload new document
                       ├─ Download document
                       └─ Delete document

5. NOTIFICATIONS
   └─→ Bell icon shows unread indicator
       └─→ User clicks bell
           └─→ Popup shows notifications
               └─→ User reads notifications
```

---

**Visual Architecture Guide Complete** ✅
