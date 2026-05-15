import React, { useState } from 'react'
import { Modal, Button, Form, Spinner, Alert } from 'react-bootstrap'
import { toast } from 'react-toastify'
import { makePayment } from '../../../axios/ticket_api'
import { PAYMENT_METHODS } from '../../../utils/ticketConstants'

const PaymentModal = ({ ticketId, show, onHide, onSuccess }) => {
  const [paymentMethod, setPaymentMethod] = useState('CASH')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [showQR, setShowQR] = useState(false)
  const [receipt, setReceipt] = useState(null)

  // ✅ Generate transaction ID
  const generateTxnId = () => {
    return "TXN" + Date.now()
  }

  // ✅ Handle UPI selection
  const handleMethodChange = (value) => {
    setPaymentMethod(value)
    setError(null)

    if (value === 'UPI') {
      setShowQR(true)
    } else {
      setShowQR(false)
    }
  }

  // ✅ Normal payment OR after UPI done
  const processPayment = async () => {
    try {
      setLoading(true)
      await makePayment(ticketId, paymentMethod)

      const txnId = generateTxnId()

      setReceipt({
        txnId,
        ticketId,
        method: paymentMethod,
        amount: 40, // or pass dynamically
        date: new Date().toLocaleString()
      })

      toast.success("Payment Successful!")
    } catch (err) {
      const errorMessage =
        err.response?.data?.message || 'Payment failed'
      setError(errorMessage)
      toast.error(errorMessage)
    } finally {
      setLoading(false)
    }
  }

  // ✅ Payment Done button (UPI)
  const handleUPIDone = () => {
    processPayment()
  }

  // ✅ Final confirmation
  const handleConfirm = () => {
    toast.success("✅ Ticket Confirmed!")
    onSuccess()
    onHide()
  }

  return (
    <Modal show={show} onHide={onHide} centered>
      <Modal.Header closeButton>
        <Modal.Title>Select Payment Method</Modal.Title>
      </Modal.Header>

      <Modal.Body>

        {error && <Alert variant="danger">{error}</Alert>}

        {/* ✅ RECEIPT VIEW */}
        {receipt ? (
          <div>
            <h5 className="text-success mb-3">✅ Payment Receipt</h5>

            <p><strong>Transaction ID:</strong> {receipt.txnId}</p>
            <p><strong>Ticket ID:</strong> #{receipt.ticketId}</p>
            <p><strong>Amount:</strong> ₹{receipt.amount}</p>
            <p><strong>Method:</strong> {receipt.method}</p>
            <p><strong>Date:</strong> {receipt.date}</p>

            <div className="alert alert-success">
              Payment Completed Successfully
            </div>

            <Button variant="success" onClick={handleConfirm} className="w-100">
              ✅ Confirm Ticket
            </Button>
          </div>
        ) : (
          <>
            {/* ✅ PAYMENT OPTIONS */}
            <Form>
              <Form.Group>
                <Form.Label className="fw-bold">Payment Method *</Form.Label>

                {PAYMENT_METHODS.map(method => (
                  <Form.Check
                    key={method.value}
                    type="radio"
                    label={method.label}
                    value={method.value}
                    checked={paymentMethod === method.value}
                    onChange={() => handleMethodChange(method.value)}
                    className="mb-2"
                  />
                ))}
              </Form.Group>
            </Form>

            {/* ✅ UPI QR SECTION */}
            {showQR && (
              <div className="text-center mt-4">
                <h6>📱 Scan to Pay</h6>

                <img
                  src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=DummyPayment"
                  alt="QR"
                />

                <p className="small mt-2">Scan using any UPI app</p>

                <Button
                  variant="success"
                  className="mt-2"
                  onClick={handleUPIDone}
                  disabled={loading}
                >
                  ✅ Payment Done
                </Button>
              </div>
            )}

            {/* ✅ NORMAL BUTTON */}
            {!showQR && (
              <div className="alert alert-info mt-3">
                <small>
                  Your ticket will be confirmed after payment.
                </small>
              </div>
            )}
          </>
        )}
      </Modal.Body>

      {/* ✅ FOOTER BUTTONS */}
      {!receipt && (
        <Modal.Footer>
          <Button variant="secondary" onClick={onHide}>
            Cancel
          </Button>

          {!showQR && (
            <Button
              variant="primary"
              onClick={processPayment}
              disabled={loading}
            >
              {loading ? (
                <>
                  <Spinner size="sm" className="me-2" />
                  Processing...
                </>
              ) : (
                'Pay Now'
              )}
            </Button>
          )}
        </Modal.Footer>
      )}
    </Modal>
  )
}

export default PaymentModal