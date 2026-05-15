# Pending Users Feature - Visual Reference

## 🎯 User Interface Overview

### Screen 1: Admin Dashboard with User Management Tab

```
┌─────────────────────────────────────────────────────────────────────┐
│  Header: Welcome, [Admin Name]! | ADMINISTRATOR Dashboard           │
├─────────────────────────────────────────────────────────────────────┤
│ Sidebar              │ Main Content                                   │
├──────────────────────┼──────────────────────────────────────────────┤
│ ▣ Dashboard          │ User Management                               │
│ ▣ Users ► ACTIVE     │                                               │
│ ▣ Programs           │ ┌─ Pending Users ─┬─ Active Users ─┬─ All ──┐│
│ ▣ Compliance         │ │ (DEFAULT TAB)    │                │ Users  ││
│ ▣ Reports            │ ├──────────────────┴────────────────┴────────┤│
│ ▣ Settings           │ │                                             ││
│                      │ │ [Refresh Button]                            ││
│                      │ │                                             ││
│                      │ │ ┌─────────────────────────────────────────┐ ││
│                      │ │ │ Pending User Approvals                  │ ││
│                      │ │ ├─────────────────────────────────────────┤ ││
│                      │ │ │ ID │ Name │ Email │ Role │ Status │ Act ││
│                      │ │ │ 1  │ John │ j@ex  │ ADMIN│ PEND  │ 👁 ││
│                      │ │ │    │ Doe  │ .com  │      │       │ ✅  ││
│                      │ │ │    │      │       │      │       │ ❌  ││
│                      │ │ │ 2  │ Jane │ ja@ex │ OP   │ PEND  │ 👁 ││
│                      │ │ │    │ Doe  │ .com  │      │       │ ✅  ││
│                      │ │ │    │      │       │      │       │ ❌  ││
│                      │ │ └─────────────────────────────────────────┘ ││
│                      │                                               │
└──────────────────────┴──────────────────────────────────────────────┘
```

### Screen 2: View User Details Modal

```
┌────────────────────────────────────────────────────────────┐
│  ✕ User Details                                            │
├────────────────────────────────────────────────────────────┤
│                                                             │
│  Name:                    [John Doe]                       │
│  Email:                   [john@example.com]               │
│  Phone:                   [1234567890]                     │
│  Role:                    [ADMINISTRATOR]                  │
│  Status:                  [PENDING]                        │
│  Created Date:            [05/07/2024 10:30:00]            │
│                                                             │
├────────────────────────────────────────────────────────────┤
│             [Close]                                         │
└────────────────────────────────────────────────────────────┘
```

### Screen 3: Approve User Modal

```
┌────────────────────────────────────────────────────────────┐
│  ✕ Approve User                                            │
├────────────────────────────────────────────────────────────┤
│                                                             │
│  Name:                    [John Doe]                       │
│  Email:                   [john@example.com]               │
│  Phone:                   [1234567890]                     │
│  Role:                    [ADMINISTRATOR]                  │
│  Status:                  [PENDING]                        │
│  Created Date:            [05/07/2024 10:30:00]            │
│                                                             │
│  Approval Notes: (optional)                                │
│  ┌─────────────────────────────────────────────────────┐   │
│  │ User verified and approved for system access        │   │
│  │                                                     │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
├────────────────────────────────────────────────────────────┤
│             [Close]  [Approve]                             │
└────────────────────────────────────────────────────────────┘
```

### Screen 4: Reject User Modal

```
┌────────────────────────────────────────────────────────────┐
│  ✕ Reject User                                             │
├────────────────────────────────────────────────────────────┤
│                                                             │
│  Name:                    [Jane Doe]                       │
│  Email:                   [jane@example.com]               │
│  Phone:                   [9876543210]                     │
│  Role:                    [OPERATOR]                       │
│  Status:                  [PENDING]                        │
│  Created Date:            [05/07/2024 11:00:00]            │
│                                                             │
│  Rejection Reason: (required) *                            │
│  ┌─────────────────────────────────────────────────────┐   │
│  │ Does not meet the eligibility criteria. Missing   │   │
│  │ required documents for verification.              │   │
│  │                                                     │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
├────────────────────────────────────────────────────────────┤
│             [Close]  [Reject]                              │
└────────────────────────────────────────────────────────────┘
```

## 🎯 User Interaction Flow

### Flow Diagram

```
START: Admin Views User Management
  ↓
┌─ Pending Users Tab Selected (DEFAULT)
│  ↓
│  Table Loads with Pending Users
│  ├─ Loading Spinner (while fetching)
│  ├─ Display Users in Table (if data loaded)
│  └─ Show Empty State (if no pending users)
│  ↓
│  Admin Sees Action Buttons for Each User:
│  ├─ 👁 View Button
│  ├─ ✅ Approve Button
│  └─ ❌ Reject Button
│  ↓
│  Admin Clicks a Button:
│  ├─ View → Modal Opens with User Details (READ-ONLY)
│  │         └─ Admin Reviews Info
│  │         └─ [Close] Button
│  │
│  ├─ Approve → Modal Opens with User Details
│  │            ├─ Approval Notes Field (OPTIONAL)
│  │            ├─ [Close] Button (Cancel)
│  │            └─ [Approve] Button (Confirm)
│  │                 ↓
│  │                 API Call: PUT /users/{id}/approve
│  │                 ↓
│  │                 Success → Table Refreshes
│  │                 Error → Show Error Message
│  │
│  └─ Reject → Modal Opens with User Details
│             ├─ Rejection Reason Field (REQUIRED)
│             ├─ [Close] Button (Cancel)
│             └─ [Reject] Button (Confirm - disabled if no reason)
│                  ↓
│                  API Call: PUT /users/{id}/reject
│                  ↓
│                  Success → Table Refreshes
│                  Error → Show Error Message
│
└─ Active Users Tab (Future)
   └─ All Users Tab (Future)

END
```

## 🎨 Color Scheme

| Element | Color | Hex | Usage |
|---------|-------|-----|-------|
| Primary Button | Blue | #0d6efd | Approve, View, Refresh |
| Success Button | Green | #198754 | Approve confirmation |
| Danger Button | Red | #dc3545 | Reject confirmation |
| Pending Badge | Yellow | #ffc107 | Status indicator |
| Admin Role | Blue | #0dcaf0 | Role badge |
| Hover State | Light Gray | #f8f9fa | Row highlight |
| Border | Light Gray | #dee2e6 | Table borders |
| Text | Dark Gray | #212529 | Primary text |

## 📱 Responsive Layouts

### Desktop (1200px+)
```
┌────────────────┬─────────────────────────────────────┐
│   Sidebar      │     Main Content - Full Width       │
│   (Fixed)      │                                     │
│                │  Table with All Columns Visible   │
│                │  Buttons in Row                    │
└────────────────┴─────────────────────────────────────┘
```

### Tablet (768px - 1199px)
```
┌────────┬──────────────────────────────────────┐
│Sidebar │      Main Content                    │
│(Narrow)│                                      │
│        │  Table with Scroll (if needed)      │
│        │  Buttons Arranged Vertically        │
└────────┴──────────────────────────────────────┘
```

### Mobile (< 768px)
```
┌──────────────────────────┐
│   Hamburger Menu         │
├──────────────────────────┤
│                          │
│    Main Content          │
│    (Full Width)          │
│                          │
│  Table with H-Scroll     │
│  Buttons Stacked         │
│  Vertically              │
│                          │
└──────────────────────────┘
```

## 🔔 Status Indicators

```
User Status Badges:
┌──────────────┐  ┌──────────────┐  ┌──────────────┐
│   PENDING    │  │   ACTIVE     │  │  REJECTED    │
│ (Yellow)     │  │ (Green)      │  │ (Red)        │
└──────────────┘  └──────────────┘  └──────────────┘

User Role Badges:
┌────────────────┐  ┌────────────────┐  ┌────────────────┐
│ ADMINISTRATOR  │  │   OPERATOR     │  │ CITIZEN        │
│ (Blue)         │  │ (Blue)         │  │ (Gray)         │
└────────────────┘  └────────────────┘  └────────────────┘
```

## 🎯 Button States

```
Normal State:
┌─────────────┐
│    ✅ View  │
└─────────────┘

Hover State:
┌─────────────┐
│ ⬆️ ✅ View  │ (Lifted effect)
└─────────────┘

Disabled State:
┌─────────────┐
│ ⊘  Approve  │ (Grayed out)
└─────────────┘

Loading State:
┌─────────────┐
│   ⟳ Loading │ (Spinner)
└─────────────┘
```

## 📊 Table Layout

```
┌────┬──────────┬──────────────┬───────────┬──────────┬──────────────┬─────────┬──────────────────┐
│ ID │  Name    │    Email     │  Phone    │   Role   │ Created Date │ Status  │  Actions         │
├────┼──────────┼──────────────┼───────────┼──────────┼──────────────┼─────────┼──────────────────┤
│ 1  │John Doe  │j@example.com │ 123456789 │ ADMIN    │ 05/07/2024   │ PENDING │ [👁] [✅] [❌]  │
├────┼──────────┼──────────────┼───────────┼──────────┼──────────────┼─────────┼──────────────────┤
│ 2  │Jane Doe  │j@example.com │ 987654321 │ OPERATOR │ 05/07/2024   │ PENDING │ [👁] [✅] [❌]  │
├────┼──────────┼──────────────┼───────────┼──────────┼──────────────┼─────────┼──────────────────┤
│ 3  │Bob Smith │b@example.com │ 555555555 │ ADMIN    │ 05/06/2024   │ PENDING │ [👁] [✅] [❌]  │
└────┴──────────┴──────────────┴───────────┴──────────┴──────────────┴─────────┴──────────────────┘
```

## ⚠️ Error States

### Network Error
```
┌─────────────────────────────────────┐
│ ⚠️  Failed to fetch pending users   │
│     Please check your connection    │
│                 [Retry]             │
└─────────────────────────────────────┘
```

### Empty State
```
┌─────────────────────────────────────┐
│ ℹ️  No pending users to approve     │
│                                     │
│    All users have been processed    │
└─────────────────────────────────────┘
```

### Loading State
```
┌─────────────────────────────────────┐
│                                     │
│        ⟳ Loading pending users...   │
│                                     │
└─────────────────────────────────────┘
```

## 🎯 Action Flow Summary

```
PENDING USERS TABLE
        ↓
    [Choose Action]
    ↙      ↓      ↘
  VIEW   APPROVE  REJECT
   ↓      ↓        ↓
  VIEW   APPROVE  REJECT
 MODAL  MODAL    MODAL
   ↓      ↓        ↓
  CLOSE  (NOTES)  (REASON*)
         (OPT)    (REQUIRED)
           ↓        ↓
        CONFIRM  CONFIRM
           ↓        ↓
         API      API
         CALL     CALL
           ↓        ↓
        REFRESH  REFRESH
         TABLE    TABLE
           ↓        ↓
         USER     USER
       APPROVED  REJECTED
```

## 📋 Component Hierarchy

```
App
└── UserDashboard
    └── SidebarLayout
        └── Row
            └── UserManagement
                └── Tab.Container
                    ├── Nav (Tabs)
                    │   ├── Pending Users (Active)
                    │   ├── Active Users
                    │   └── All Users
                    └── Tab.Content
                        └── PendingUsers
                            ├── Header (Title + Refresh)
                            ├── Alert (Error)
                            ├── Card
                            │   └── Table
                            │       ├── thead
                            │       └── tbody
                            │           ├── tr (User 1)
                            │           ├── tr (User 2)
                            │           └── ...
                            └── Modal
                                ├── Header
                                ├── Body (Form)
                                └── Footer (Buttons)
```

---

**Visual Reference Guide v1.0**
**Last Updated**: May 7, 2026
