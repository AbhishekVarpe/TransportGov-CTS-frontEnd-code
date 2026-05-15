import React, { useState } from 'react'
import { Card, Button, Form, Alert, Spinner } from 'react-bootstrap'
import { toast } from 'react-toastify'
import { makePayment } from '../../../axios/ticket_api'
import { PAYMENT_METHODS } from '../../../utils/ticketConstants'

const PaymentProcess = ({ ticketId, fareAmount, onSuccess, onCancel }) => {
  const [paymentMethod, setPaymentMethod] = useState('CASH')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [showQR, setShowQR] = useState(false)
  const [receipt, setReceipt] = useState(null)

  // ✅ Generate Random Transaction ID
  const generateTxnId = () => {
    return "TXN" + Math.floor(Math.random() * 1000000000)
  }

  const handlePayment = async () => {
    if (!paymentMethod) {
      setError('Please select a payment method')
      return
    }

    // ✅ UPI FLOW (QR instead of direct payment)
    if (paymentMethod === 'UPI') {
      setShowQR(true)
      return
    }

    processPayment()
  }

  // ✅ Actual payment simulation
  const processPayment = async () => {
    try {
      setLoading(true)
      setError(null)

      await makePayment(ticketId, paymentMethod)

      const txnId = generateTxnId()

      // ✅ Create receipt
      setReceipt({
        txnId,
        method: paymentMethod,
        amount: fareAmount,
        date: new Date().toLocaleString(),
        ticketId
      })

      toast.success('Payment successful!')

    } catch (err) {
      const errorMessage =
        err.response?.data?.message || 'Payment failed. Please try again.'
      setError(errorMessage)
      toast.error(errorMessage)
    } finally {
      setLoading(false)
    }
  }

  // ✅ After QR "Payment Done"
  const handleUPIPaymentDone = () => {
    setShowQR(false)
    processPayment()
  }

  // ✅ After receipt confirm
  const handleConfirmTicket = () => {
    toast.success("✅ Ticket Confirmed Successfully!")
    if (onSuccess) onSuccess()
  }

  // ✅ ===================== RECEIPT UI =====================
  if (receipt) {
    return (
      <Card className="border-success shadow">
        <Card.Header className="bg-success text-white">
          <h5>✅ Payment Receipt</h5>
        </Card.Header>

        <Card.Body>
          <p><strong>Transaction ID:</strong> {receipt.txnId}</p>
          <p><strong>Ticket ID:</strong> #{receipt.ticketId}</p>
          <p><strong>Amount:</strong> ₹{parseFloat(receipt.amount).toFixed(2)}</p>
          <p><strong>Payment Method:</strong> {receipt.method}</p>
          <p><strong>Date:</strong> {receipt.date}</p>

          <div className="alert alert-success mt-3">
            ✅ Payment Completed Successfully
          </div>

          <Button variant="success" onClick={handleConfirmTicket} className="w-100">
            Confirm Ticket
          </Button>
        </Card.Body>
      </Card>
    )
  }

  return (
    <Card className="shadow-sm border-primary">
      <Card.Header className="bg-primary text-white">
        <h5>💳 Payment Process</h5>
      </Card.Header>

      <Card.Body>

        {/* Ticket Info */}
        <div className="alert alert-info">
          Ticket ID: #{ticketId} | Amount: ₹{fareAmount}
        </div>

        {error && <Alert variant="danger">{error}</Alert>}

        {/* Payment Method */}
        <Form>
          {PAYMENT_METHODS.map(method => (
            <Form.Check
              key={method.value}
              type="radio"
              label={method.label}
              value={method.value}
              checked={paymentMethod === method.value}
              onChange={(e) => {
                setPaymentMethod(e.target.value)
                setShowQR(false)
              }}
              className="mb-2"
            />
          ))}
        </Form>

        {/* ✅ UPI QR SECTION */}
        {showQR && (
          <div className="text-center mt-4">
            <h6>📱 Scan QR to Pay</h6>

            {/* Dummy QR */}
            <img
              src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=DummyUPIPayment"
              alt="QR Code"
            />

            <p className="mt-2 small text-muted">
              Scan using any UPI app
            </p>

            <Button
              variant="success"
              onClick={handleUPIPaymentDone}
              className="mt-3"
            >
              ✅ Payment Done
            </Button>
          </div>
        )}

        {/* Buttons */}
        {!showQR && (
          <div className="d-flex gap-2 mt-3">
            <Button variant="secondary" onClick={onCancel}>
              Cancel
            </Button>

            <Button variant="success" onClick={handlePayment}>
              {loading ? (
                <>
                  <Spinner size="sm" className="me-2" />
                  Processing...
                </>
              ) : (
                'Proceed Payment'
              )}
            </Button>
          </div>
        )}
      </Card.Body>
    </Card>
  )
}

export default PaymentProcess
