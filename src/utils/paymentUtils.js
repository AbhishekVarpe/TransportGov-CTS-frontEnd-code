/**
 * Payment Utilities - Helper functions for payment gateway
 */

/**
 * Generate a random Transaction ID
 * Format: TXN-XXXXXXXX (8 random alphanumeric characters)
 */
export const generateTransactionId = () => {
  const timestamp = Date.now().toString(36).toUpperCase()
  const randomStr = Math.random().toString(36).substring(2, 10).toUpperCase()
  return `TXN-${timestamp}${randomStr}`.substring(0, 15)
}

/**
 * Get current date and time in formatted string
 * Format: "DD-MM-YYYY HH:MM:SS"
 */
export const getCurrentDateTime = () => {
  const now = new Date()
  const day = String(now.getDate()).padStart(2, '0')
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const year = now.getFullYear()
  const hours = String(now.getHours()).padStart(2, '0')
  const minutes = String(now.getMinutes()).padStart(2, '0')
  const seconds = String(now.getSeconds()).padStart(2, '0')
  
  return `${day}-${month}-${year} ${hours}:${minutes}:${seconds}`
}

/**
 * Format amount to Indian currency format
 */
export const formatCurrency = (amount) => {
  return parseFloat(amount).toLocaleString('en-IN', {
    style: 'currency',
    currency: 'INR'
  })
}

/**
 * Validate card number (12 digits for full card number)
 */
export const validateCardNumber = (cardNumber) => {
  return /^\d{12}$/.test(cardNumber.replace(/\s/g, ''))
}

/**
 * Validate CVV (3 or 4 digits)
 */
export const validateCVV = (cvv) => {
  return /^\d{3,4}$/.test(cvv)
}

/**
 * Validate expiry date (MM/YY format)
 */
export const validateExpiryDate = (expiry) => {
  const [month, year] = expiry.split('/')
  if (!month || !year) return false
  
  const monthNum = parseInt(month)
  const yearNum = parseInt(year)
  
  if (monthNum < 1 || monthNum > 12) return false
  if (yearNum < new Date().getFullYear() % 100) return false
  
  return /^\d{2}\/\d{2}$/.test(expiry)
}

/**
 * Validate UPI ID format
 */
export const validateUPIId = (upiId) => {
  return /^[a-zA-Z0-9._-]+@[a-zA-Z]{3,}$/.test(upiId)
}
