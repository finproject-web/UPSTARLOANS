// Customers who should see the insurance document in Spanish.
// Add customer emails here (most reliable) — matched case-insensitively.
// You can also add full names as "FirstName LastName".
export const SPANISH_INSURANCE_CUSTOMERS = [
  'upstarsloans@gmail.com',
  'joselucianomejia@gmail.com',
  'dilmary1971@icloud.com',
];

/**
 * Check if a customer should see the insurance document in Spanish.
 * Matches by email (if entry contains '@') or by full name (case-insensitive).
 * @param {Object} customerData - { email, firstName, lastName, ... }
 * @returns {boolean}
 */
export function isSpanishCustomer(customerData) {
  if (!customerData || !SPANISH_INSURANCE_CUSTOMERS.length) return false

  const email = (customerData.email || '').trim().toLowerCase()
  let fullName = ''
  if (customerData.firstName || customerData.lastName) {
    fullName = `${customerData.firstName || ''} ${customerData.lastName || ''}`.trim().replace(/\s+/g, ' ').toLowerCase()
  } else if (customerData.name) {
    fullName = customerData.name.trim().replace(/\s+/g, ' ').toLowerCase()
  }

  return SPANISH_INSURANCE_CUSTOMERS.some((entry) => {
    const key = entry.trim().toLowerCase()
    if (!key) return false
    if (key.includes('@')) {
      return email === key
    }
    return fullName === key
  })
}
