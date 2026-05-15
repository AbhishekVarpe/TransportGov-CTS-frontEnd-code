import React, { useState, useEffect } from 'react';
import { FaCheckCircle, FaTimesCircle, FaEye, FaFileAlt, FaUser, FaCalendar, FaSearch } from 'react-icons/fa';
import api from '../../../config/axios.config';
import { toast } from 'react-toastify';
import './AdminDocumentVerification.css';

const AdminDocumentVerification = () => {
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedDocument, setSelectedDocument] = useState(null);
  const [verificationComment, setVerificationComment] = useState('');
  const [filterStatus, setFilterStatus] = useState('PENDING');
  const [searchCitizen, setSearchCitizen] = useState('');

  // Fetch documents based on filter
  useEffect(() => {
    fetchDocuments();
  }, [filterStatus]);

  const fetchDocuments = async () => {
    setLoading(true);
    try {
      const response = await api.get('/admin/documents/verify', {
        params: {
          status: filterStatus,
          search: searchCitizen
        }
      });
      setDocuments(response.data || []);
    } catch (error) {
      console.error('Error fetching documents:', error);
      toast.error('Failed to load documents');
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (documentId) => {
    try {
      await api.post(`/admin/documents/${documentId}/approve`, {
        comment: verificationComment
      });
      toast.success('Document approved successfully');
      setSelectedDocument(null);
      setVerificationComment('');
      fetchDocuments();
    } catch (error) {
      console.error('Error approving document:', error);
      const errorMsg = error.response?.data?.message || 'Failed to approve document';
      toast.error(errorMsg);
    }
  };

  const handleReject = async (documentId, rejectionReason) => {
    if (!rejectionReason.trim()) {
      toast.error('Please provide a rejection reason');
      return;
    }

    try {
      await api.post(`/admin/documents/${documentId}/reject`, {
        rejectionReason: rejectionReason
      });
      toast.success('Document rejected successfully');
      setSelectedDocument(null);
      setVerificationComment('');
      fetchDocuments();
    } catch (error) {
      console.error('Error rejecting document:', error);
      const errorMsg = error.response?.data?.message || 'Failed to reject document';
      toast.error(errorMsg);
    }
  };

  const handleViewDocument = async (documentId) => {
    try {
      const response = await api.get(`/admin/documents/${documentId}`);
      setSelectedDocument(response.data);
    } catch (error) {
      console.error('Error fetching document:', error);
      toast.error('Failed to load document details');
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    fetchDocuments();
  };

  return (
    <div className="admin-verification-container">
      <div className="verification-header">
        <h1><FaCheckCircle /> Document Verification</h1>
        <p>Review and verify citizen documents</p>
      </div>

      <div className="verification-controls">
        <div className="filter-section">
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="filter-select"
          >
            <option value="PENDING">Pending Review</option>
            <option value="APPROVED">Approved</option>
            <option value="REJECTED">Rejected</option>
            <option value="ALL">All Documents</option>
          </select>
        </div>

        <form onSubmit={handleSearch} className="search-section">
          <input
            type="text"
            placeholder="Search by citizen name or email..."
            value={searchCitizen}
            onChange={(e) => setSearchCitizen(e.target.value)}
            className="search-input"
          />
          <button type="submit" className="search-btn">
            <FaSearch /> Search
          </button>
        </form>
      </div>

      <div className="verification-content">
        {/* Documents List */}
        <div className="documents-panel">
          <h3>Documents ({documents.length})</h3>
          
          {loading ? (
            <div className="loading-state">Loading documents...</div>
          ) : documents.length === 0 ? (
            <div className="empty-state">
              <FaFileAlt className="empty-icon" />
              <p>No documents found</p>
            </div>
          ) : (
            <div className="document-list">
              {documents.map(doc => (
                <div
                  key={doc.id}
                  className={`document-item ${selectedDocument?.id === doc.id ? 'selected' : ''}`}
                  onClick={() => handleViewDocument(doc.id)}
                >
                  <div className="item-header">
                    <FaFileAlt className="item-icon" />
                    <div className="item-info">
                      <h4>{doc.documentType}</h4>
                      <p className="citizen-name"><FaUser /> {doc.citizenName}</p>
                    </div>
                  </div>
                  <div className="item-meta">
                    <span className="date"><FaCalendar /> {new Date(doc.uploadedDate).toLocaleDateString()}</span>
                    <span className={`status ${doc.verificationStatus.toLowerCase()}`}>
                      {doc.verificationStatus}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Document Details Panel */}
        <div className="details-panel">
          {selectedDocument ? (
            <div className="document-details">
              <div className="details-header">
                <h3>Document Details</h3>
                <button className="close-btn" onClick={() => setSelectedDocument(null)}>×</button>
              </div>

              <div className="details-content">
                {/* Citizen Information */}
                <div className="info-section">
                  <h4>Citizen Information</h4>
                  <div className="info-grid">
                    <div className="info-item">
                      <label>Name</label>
                      <p>{selectedDocument.citizenName}</p>
                    </div>
                    <div className="info-item">
                      <label>Email</label>
                      <p>{selectedDocument.citizenEmail}</p>
                    </div>
                    <div className="info-item">
                      <label>Phone</label>
                      <p>{selectedDocument.citizenPhone}</p>
                    </div>
                  </div>
                </div>

                {/* Document Information */}
                <div className="info-section">
                  <h4>Document Information</h4>
                  <div className="info-grid">
                    <div className="info-item">
                      <label>Document Type</label>
                      <p>{selectedDocument.documentType}</p>
                    </div>
                    <div className="info-item">
                      <label>Uploaded Date</label>
                      <p>{new Date(selectedDocument.uploadedDate).toLocaleDateString()}</p>
                    </div>
                    <div className="info-item">
                      <label>Status</label>
                      <p className={`status-badge ${selectedDocument.verificationStatus.toLowerCase()}`}>
                        {selectedDocument.verificationStatus}
                      </p>
                    </div>
                  </div>
                  
                  {selectedDocument.description && (
                    <div className="description-box">
                      <label>Description</label>
                      <p>{selectedDocument.description}</p>
                    </div>
                  )}

                  {selectedDocument.rejectionReason && (
                    <div className="rejection-box">
                      <label>Rejection Reason</label>
                      <p>{selectedDocument.rejectionReason}</p>
                    </div>
                  )}

                  {selectedDocument.verificationComment && (
                    <div className="comment-box">
                      <label>Verification Comment</label>
                      <p>{selectedDocument.verificationComment}</p>
                    </div>
                  )}
                </div>

                {/* Document Preview */}
                {selectedDocument.fileUrl && (
                  <div className="document-preview">
                    <h4>Document Preview</h4>
                    <div className="preview-container">
                      <img
                        src={selectedDocument.fileUrl}
                        alt="Document"
                        className="preview-image"
                      />
                    </div>
                    <a
                      href={selectedDocument.fileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="download-link"
                    >
                      View Full Size
                    </a>
                  </div>
                )}

                {/* Verification Actions */}
                {selectedDocument.verificationStatus === 'PENDING' && (
                  <div className="verification-actions">
                    <div className="comment-section">
                      <label htmlFor="comment">Verification Comment (Optional)</label>
                      <textarea
                        id="comment"
                        value={verificationComment}
                        onChange={(e) => setVerificationComment(e.target.value)}
                        placeholder="Add any comments or notes about this document..."
                        rows="3"
                        className="comment-textarea"
                      />
                    </div>

                    <div className="action-buttons">
                      <button
                        className="btn-approve"
                        onClick={() => handleApprove(selectedDocument.id)}
                      >
                        <FaCheckCircle /> Approve
                      </button>
                      <button
                        className="btn-reject"
                        onClick={() => {
                          const reason = prompt('Please provide a reason for rejection:');
                          if (reason) {
                            handleReject(selectedDocument.id, reason);
                          }
                        }}
                      >
                        <FaTimesCircle /> Reject
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="empty-selection">
              <FaEye className="empty-icon" />
              <p>Select a document to view details and verify</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDocumentVerification;
