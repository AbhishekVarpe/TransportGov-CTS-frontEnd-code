// import React, { useState, useEffect, useRef } from "react"
// import { useRole } from "../../hooks/useRole"
// import UserManagement from "../features/user/UserManagement"
// import SidebarLayout from "../../components/SidebarLayout"
// import "./Dashboard.css"

// import RouteScheduleDashboard from "../features/routes_schedule/RouteScheduleDashboard"

// import { FaUserCog, FaChartBar, FaCog, FaFileAlt, FaClipboardCheck, FaBus } from "react-icons/fa"
// import { BiSolidBell } from "react-icons/bi"
// import { Col, Row } from "react-bootstrap"
// import ProgramsResources from "../features/programs_resources/ProgramsResources"
// import ComplianceList from "../features/compliance_audits/complianceList"
// import AuditsList from "../features/compliance_audits/AuditsList"
// import Reports from "../features/reports/Reports"
// import Notifications from "../features/notification/Notifications"

// import { ROLES } from "../../config/roleConfig"


// const iconMap = {
//   users: <FaUserCog />,
//   "programs-resources": <FaFileAlt />,
//   routes: <FaBus />,
//   compliance: <FaClipboardCheck />,
//   audits: <FaClipboardCheck />,
//   reports: <FaChartBar />,
//   notifications: <BiSolidBell />,
//   settings: <FaCog />
// }

// const UserDashboard = () => {
//   const { user, role, canAccess } = useRole()
//   const [activeKey, setActiveKey] = useState("programs-resources")
  
//   /* ----------------------- Notification popup logic ----------------------- */
//   const [showPopup, setShowPopup] = useState(false)
//   const panelRef = useRef(null)

//   useEffect(() => {
//     const handleClickOutside = (event) => {
//       if (panelRef.current && !panelRef.current.contains(event.target)) {
//         setShowPopup(false)
//       }
//     }

//     if (showPopup) {
//       document.addEventListener("mousedown", handleClickOutside)
//     }

//     return () => {
//       document.removeEventListener("mousedown", handleClickOutside)
//     }
//   }, [showPopup])

//   /* -------------------------- ROLE BASED MENU ----------------------------- */

//   const baseMenuItems = [
//     { key: "programs-resources", label: "Programs & Resources" },
//     { key: "routes", label: "Routes & Schedules" },
//     { key: "reports", label: "Reports" }
//   ]

//   const adminMenuItems = [
//     { key: "users", label: "User Management" },
//     { key: "settings", label: "Settings" }
//   ]

//   const complianceMenuItems = [
//     { key: "compliance", label: "Compliance" },
//     { key: "audits", label: "Audits" }
//   ]

//   const notificationManagementItem = {
//     key: "notifications",
//     label: "Notifications"
//   }

//   let menuItems = [...baseMenuItems]

//   // ✅ Admin
//   if (role === ROLES.ADMINISTRATOR) {
//     menuItems = [
//       { key: "users", label: "User Management" },
//       notificationManagementItem,
//       ...baseMenuItems,
//       ...complianceMenuItems,
//       { key: "settings", label: "Settings" }
//     ]
//   }
//   // ✅ Program Manager
//   else if (role === ROLES.PROGRAM_MANAGER) {
//     menuItems = [
//       notificationManagementItem,
//       ...baseMenuItems,
//       ...complianceMenuItems
//     ]
//   }
//   // ✅ Compliance Officer
//   else if (role === ROLES.COMPLIANCE_OFFICER) {
//     menuItems = [
//       notificationManagementItem,
//       ...complianceMenuItems,
//       { key: "reports", label: "Reports" }
//     ]
//   }
//   // ✅ Transport Officer
//   else if (role === ROLES.TRANSPORT_OFFICER) {
//     menuItems = [
//       notificationManagementItem,
//       ...baseMenuItems
//     ]
//   }
//   // ✅ Citizen & Government Auditor
//   else if (
//     role === ROLES.CITIZEN_PASSENGER ||
//     role === ROLES.GOVERNMENT_AUDITOR
//   ) {
//     menuItems = [...baseMenuItems] // No notification menu for citizens
//   }



//   const renderContent = () => {
//     switch (activeKey) {
//       case "users":
//         return canAccess("UserManagement") ? (
//           <UserManagement />
//         ) : (
//           <div className="alert alert-danger">Access Denied</div>
//         )

//       case "programs-resources":
//         return <ProgramsResources />

//       case "routes":
//         return <RouteScheduleDashboard />

//       case "compliance":
//         return <ComplianceList />

//       case "audits":
//         return <AuditsList />

//       case "reports":
//         return <Reports />

//       case "notifications":
//         return <Notifications />

//       case "settings":
//         return <h4>Settings</h4>

//       default:
//         return null
//     }
//   }

//   return (
//     <SidebarLayout
//       menuItems={menuItems}
//       activeKey={activeKey}
//       onSelect={setActiveKey}
//       iconMap={iconMap}
//     >
//       <Row className="mb-4 align-items-center justify-content-between">
//         <Col>
//           <h1>Welcome, {user?.name}!</h1>
//           <p>{role}</p>
//         </Col>

//         {/* ✅ Notification Bell */}
//         <Col xs="auto">
//           <BiSolidBell
//             size={24}
//             style={{ cursor: "pointer" }}
//             onClick={() => setShowPopup((prev) => !prev)}
//           />
//         </Col>
//       </Row>

//       {/* ✅ Notification Popup */}
//       {showPopup && (
//         <div ref={panelRef}>
//           <Notifications isPopup={true} />
//         </div>
//       )}

//       <hr />

//       {renderContent()}
//     </SidebarLayout>
//   )
// }

// export default UserDashboard

 
 import React, { useState, useEffect, useRef } from "react";
import { useRole } from "../../hooks/useRole";
import SidebarLayout from "../../components/SidebarLayout";
import "./Dashboard.css";
 
import {
  FaUserCog,
  FaChartBar,
  FaCog,
  FaFileAlt,
  FaClipboardCheck,
  FaBus,
  FaKey,
} from "react-icons/fa";
import { BiSolidBell } from "react-icons/bi";
import { Col, Row } from "react-bootstrap";
 import Reports from "../features/reports/Reports";
import UserManagement from "../features/user/UserManagement";
import ProgramsResources from "../features/programs_resources/ProgramsResources";
import Notifications from "../features/notification/Notifications";
import ComplianceList from "../features/Compliance_audits/ComplianceList";
import AuditsList from "../features/compliance_audits/AuditsList";
import RouteScheduleDashboard from "../features/routes_schedule/RouteScheduleDashboard";
import UserResetPassword from "../features/authentication/UserResetPassword";
import UserSettings from "../features/settings/UserSettings";

import { ROLES } from "../../config/roleConfig";/* -------------------------------- ICON MAP -------------------------------- */
 
const iconMap = {
  users: <FaUserCog />,
  "programs-resources": <FaFileAlt />,
  routes: <FaBus />,
  compliance: <FaClipboardCheck />,
  audits: <FaClipboardCheck />,
  reports: <FaChartBar />,
  notifications: <BiSolidBell />,
  settings: <FaCog />,
  "reset-password": <FaKey />,
};
 
/* ----------------------------- MAIN COMPONENT ------------------------------ */
 
const UserDashboard = () => {
  const { user, role, canAccess } = useRole();
  const [activeKey, setActiveKey] = useState("programs-resources");
 
  /* ----------------------- Notification popup logic ----------------------- */
  const [showPopup, setShowPopup] = useState(false);
  const panelRef = useRef(null);
 
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (panelRef.current && !panelRef.current.contains(event.target)) {
        setShowPopup(false);
      }
    };
 
    if (showPopup) {
      document.addEventListener("mousedown", handleClickOutside);
    }
 
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showPopup]);
 
  /* -------------------------- ROLE BASED MENU ----------------------------- */
 
  const baseMenuItems = [
    { key: "programs-resources", label: "Programs & Resources" },
    { key: "routes", label: "Routes & Schedules" },
    { key: "reports", label: "Reports" },
    { key: "reset-password", label: "Reset Password" },
  ];

  const adminMenuItems = [
    { key: "users", label: "User Management" },
    { key: "settings", label: "Settings" },
  ];

  const complianceMenuItems = [
    { key: "compliance", label: "Compliance" },
    { key: "audits", label: "Audits" },
  ];
  const notificationManagementItem = {
  key: "notifications",
  label: "Notifications",
};  let menuItems = [...baseMenuItems];
 
// ✅ Admin
if (role === ROLES.ADMINISTRATOR) {
  menuItems = [
    { key: "users", label: "User Management" },
    notificationManagementItem,
    ...baseMenuItems,
    ...complianceMenuItems,
    { key: "settings", label: "Settings" },
  ];
}
 
// ✅ Program Manager
else if (role === ROLES.PROGRAM_MANAGER) {
  menuItems = [
    notificationManagementItem,
    {key : "Routes", label : "Routes & Schedules"}, 
    ...baseMenuItems,
    ...complianceMenuItems,
  ];
}
 
// ✅ Compliance Officer
else if (role === ROLES.COMPLIANCE_OFFICER) {
  menuItems = [
    notificationManagementItem,
    ...complianceMenuItems,
    { key: "reports", label: "Reports" },
  ];
}
 
// ✅ Transport Officer
else if (role === ROLES.TRANSPORT_OFFICER) {
  menuItems = [
    notificationManagementItem,
    ...baseMenuItems,
  ];
}
 
// ✅ Citizen & Government Auditor
else if (
  role === ROLES.CITIZEN_PASSENGER ||
  role === ROLES.GOVERNMENT_AUDITOR
) {
  menuItems = [...baseMenuItems]; // ❌ no notification menu
}
  /* --------------------------- RENDER CONTENT ----------------------------- */
 
  const renderContent = () => {
    switch (activeKey) {
      case "users":
        return canAccess("UserManagement") ? (
          <UserManagement />
        ) : (
          <div className="alert alert-danger">Access Denied</div>
        );

      case "programs-resources":
        return <ProgramsResources />;

      case "routes":
        return <RouteScheduleDashboard />;

      case "compliance":
        return <ComplianceList />;

      case "audits":
        return <AuditsList />;

      case "reports":
        return <Reports />;

      case "notifications":
        return <Notifications />;

      case "reset-password":
        return <UserResetPassword />;

      case "settings":
        return <UserSettings />;

      default:
        return null;
    }
  };  /* ------------------------------- UI ------------------------------------ */
 
  return (
    <SidebarLayout
      menuItems={menuItems}
      activeKey={activeKey}
      onSelect={setActiveKey}
      iconMap={iconMap}
    >
      <Row className="mb-4 align-items-center justify-content-between">
        <Col>
          <h1>Welcome, {user?.name}!</h1>
          <p>{role}</p>
        </Col>
 
        {/* ✅ Notification Bell */}
        <Col xs="auto">
          <BiSolidBell
            size={24}
            style={{ cursor: "pointer" }}
            onClick={() => setShowPopup((prev) => !prev)}
          />
        </Col>
      </Row>
 
      {/* ✅ Notification Popup */}
      {showPopup && (
        <div ref={panelRef}>
          <Notifications isPopup={true} />
        </div>
      )}
 
      <hr />
 
      {renderContent()}
    </SidebarLayout>
  );
};
 
export default UserDashboard;
 