import React, { useEffect, useState } from "react";
import {
  getUserNotifications,
  getCitizenNotifications,
  markAsRead,
  pushNotification
} from "../../../axios/notification_api";
import "./Notifications.css";
import { useRole } from "../../../hooks/useRole";

const Notifications = ({ isPopup = false, onHasUnreadChange }) => {
  const { user, role } = useRole();
  const userId = user?.id || user?.userId || user?.phone;

  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAll, setShowAll] = useState(false);

  const [formData, setFormData] = useState({
    targetUserId: "",
    email: "",
    message: "",
    category: "PROGRAM"
  });

  const fetchNotifications = async () => {
    try {
      let res;
      if (role === "CITIZEN_PASSENGER") {
        res = await getCitizenNotifications(userId);
      } else {
        res = await getUserNotifications(userId);
      }
      setNotifications(res.data || []);
    } catch (err) {
      console.error("Notification fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotifications();
    const interval = setInterval(fetchNotifications, 8000);
    return () => clearInterval(interval);
  }, [role, userId]);

  const sortedNotifications = [...notifications].sort(
    (a, b) => new Date(b.createdDate) - new Date(a.createdDate)
  );

  const hasUnread = sortedNotifications.some((n) => n.status === "UNREAD");

  useEffect(() => {
    if (onHasUnreadChange) {
      onHasUnreadChange(hasUnread);
    }
  }, [hasUnread, onHasUnreadChange]);

  const handleRead = async (id) => {
    await markAsRead(id);
    setNotifications((prev) =>
      prev.map((n) =>
        n.notificationId === id ? { ...n, status: "READ" } : n
      )
    );
  };

  const handleSend = async () => {
    try {
      await pushNotification({
        userId: Number(formData.targetUserId),
        email: formData.email,
        message: formData.message,
        category: formData.category
      });
      alert("✅ Notification Sent Successfully");
      fetchNotifications();
    } catch (err) {
      console.error(err);
    }
  };

  const formatDateTime = (dateStr) => {
    if (!dateStr) return "Just now";
    const date = new Date(dateStr);
    return date.toLocaleDateString() + " | " + date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  if (loading) return <div className="loader-container"><div className="loader"></div></div>;

  if (isPopup) {
    return (
      <div className="popup-panel">
        <div className="popup-header">
          <h4>🔔 Notifications</h4>
          {hasUnread && <span className="unread-dot-label">New</span>}
        </div>

        <div className="popup-scroll">
          {sortedNotifications.length === 0 && (
            <div className="empty-state">No new messages</div>
          )}

          {sortedNotifications.map((n) => (
            <div key={n.notificationId} className={`popup-item ${n.status === "UNREAD" ? "unread" : ""}`}>
              <div className="item-meta">
                <span className={`badge ${n.category?.toLowerCase()}`}>{n.category}</span>
                <span className="timestamp">{formatDateTime(n.createdDate)}</span>
              </div>
              <p className="msg-text">{n.message}</p>
              {n.status === "UNREAD" && (
                <button className="mark-read-btn" onClick={() => handleRead(n.notificationId)}>
                  Mark as Read
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="notification-container">
      <div className="send-box modern-card">
        <h3>🚀 Create Notification</h3>
        <div className="form-grid">
          <input
            placeholder="Target User ID"
            type="number"
            value={formData.targetUserId}
            onChange={(e) => setFormData({ ...formData, targetUserId: e.target.value })}
          />
          <input
            placeholder="User Email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          />
          <select
            value={formData.category}
            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
          >
            <option>PROGRAM</option>
            <option>ROUTE</option>
            <option>TICKET</option>
            <option>COMPLIANCE</option>
          </select>
        </div>
        <textarea
          placeholder="Type your message here..."
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
        />
        <button className="primary-btn" onClick={handleSend}>Broadcast Message</button>
      </div>

      <div className="list-controls">
        <button className="secondary-btn" onClick={() => setShowAll(!showAll)}>
          {showAll ? "Hide Notifications" : "View All Notifications"}
        </button>
      </div>

      {showAll && (
        <div className="notification-grid">
          {sortedNotifications.map((n) => (
            <div
              key={n.notificationId}
              className={`notification-card ${n.category?.toLowerCase()} ${n.status === "READ" ? "is-read" : ""}`}
            >
              <div className="card-header">
                <span className="cat-badge">{n.category}</span>
                <span className="time-stamp">{formatDateTime(n.createdDate)}</span>
              </div>
              <div className="card-body">
                <p>{n.message}</p>
              </div>
              <div className="card-footer">
                <span className="status-indicator">{n.status}</span>
                {n.status === "UNREAD" && (
                  <button onClick={() => handleRead(n.notificationId)}>Mark Read</button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Notifications;