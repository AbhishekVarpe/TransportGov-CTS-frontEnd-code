import React, { useState, useEffect } from "react";
import { Modal, Button, Form, Spinner, Alert } from "react-bootstrap";
import { createAudit } from "../../../axios/audits_api";
import { decodeJwt } from "../../../services/AuthService";
import { toast } from "react-toastify";
import { FaPlus } from "react-icons/fa";

const CreateAuditModal = ({ show, onHide, onSuccess }) => {
  const [formData, setFormData] = useState({
    officerId: "",
    scope: "",
    finding: ""
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  // Only 3 scopes
  const scopes = [
    "PROGRAM",
    "TICKET",
    "ROUTE"
  ];

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      const decoded = decodeJwt(token);
      if (decoded && decoded.id) {
        setFormData((prev) => ({
          ...prev,
          officerId: decoded.id // Set officerId from the decoded JWT
        }));
      }
    }
  }, []);

  const validateForm = () => {
    const newErrors = {};

    if (!formData.officerId.trim()) {
      newErrors.officerId = "Officer ID is required";
    } else if (!/^\d+$/.test(formData.officerId)) {
      newErrors.officerId = "Officer ID must be a number";
    }

    if (!formData.scope.trim()) {
      newErrors.scope = "Scope is required";
    }

    if (!formData.finding.trim()) {
      newErrors.finding = "Findings are required";
    } else if (formData.finding.trim().length < 10) {
      newErrors.finding = "Findings must be at least 10 characters";
    }

    return newErrors;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: ""
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newErrors = validateForm();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      toast.error("Please fix the errors below");
      return;
    }

    setLoading(true);

    try {
      const auditData = {
        officerId: parseInt(formData.officerId),
        scope: formData.scope,
        finding: formData.finding
      };

      console.log("Creating audit with data:", auditData);
      const response = await createAudit(auditData);

      console.log("Audit created successfully:", response.data);
      toast.success("Audit created successfully!");

      // Reset form
      setFormData({
        officerId: "",
        scope: "",
        finding: ""
      });
      setErrors({});

      // Close modal and trigger refresh
      onHide();
      if (onSuccess) {
        onSuccess();
      }
    } catch (error) {
      console.error("Error creating audit:", error);
      const errorMessage = error.response?.data?.message || "Failed to create audit";
      toast.error(errorMessage);

      // Show specific field errors if available
      if (error.response?.data?.errors) {
        setErrors(error.response.data.errors);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setFormData({
      officerId: "",
      scope: "",
      finding: ""
    });
    setErrors({});
    onHide();
  };

  return (
    <Modal show={show} onHide={handleClose} centered size="lg">
      <Modal.Header closeButton>
        <Modal.Title>
          <FaPlus className="me-2" />
          Create New Audit
        </Modal.Title>
      </Modal.Header>

      <Modal.Body>
        <Form onSubmit={handleSubmit}>
          {/* Officer ID Field */}
          <Form.Group className="mb-3">
            <Form.Label className="fw-bold">Officer ID *</Form.Label>
            <Form.Control
              type="number"
              name="officerId"
              placeholder="Enter officer ID (e.g., 1, 2, 3)"
              value={formData.officerId}
              onChange={handleInputChange}
              isInvalid={!!errors.officerId}
              disabled={loading}
              min="1"
            />
            {errors.officerId && (
              <Form.Control.Feedback type="invalid" className="d-block">
                {errors.officerId}
              </Form.Control.Feedback>
            )}
            <Form.Text className="text-muted">
              Enter the ID of the auditing officer
            </Form.Text>
          </Form.Group>

          {/* Scope Field */}
          <Form.Group className="mb-3">
            <Form.Label className="fw-bold">Scope *</Form.Label>
            <Form.Select
              name="scope"
              value={formData.scope}
              onChange={handleInputChange}
              isInvalid={!!errors.scope}
              disabled={loading}
            >
              <option value="">Select Scope</option>
              {scopes.map((scope) => (
                <option key={scope} value={scope}>
                  {scope}
                </option>
              ))}
            </Form.Select>
            {errors.scope && (
              <Form.Control.Feedback type="invalid" className="d-block">
                {errors.scope}
              </Form.Control.Feedback>
            )}
          </Form.Group>

          {/* Finding Field */}
          <Form.Group className="mb-3">
            <Form.Label className="fw-bold">Findings *</Form.Label>
            <Form.Control
              as="textarea"
              name="finding"
              placeholder="Enter audit findings..."
              value={formData.finding}
              onChange={handleInputChange}
              isInvalid={!!errors.finding}
              disabled={loading}
              rows={4}
              maxLength={500}
            />
            <Form.Text className="text-muted d-block">
              {formData.finding.length}/500 characters
            </Form.Text>
            {errors.finding && (
              <Form.Control.Feedback type="invalid" className="d-block">
                {errors.finding}
              </Form.Control.Feedback>
            )}
          </Form.Group>
        </Form>
      </Modal.Body>

      <Modal.Footer>
        <Button variant="secondary" onClick={handleClose} disabled={loading}>
          Cancel
        </Button>
        <Button
          variant="primary"
          onClick={handleSubmit}
          disabled={loading}
        >
          {loading ? (
            <>
              <Spinner
                as="span"
                animation="border"
                size="sm"
                role="status"
                aria-hidden="true"
                className="me-2"
              />
              Creating...
            </>
          ) : (
            <>
              <FaPlus className="me-2" />
              Create Audit
            </>
          )}
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default CreateAuditModal;
