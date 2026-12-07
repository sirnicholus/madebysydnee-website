export const limits = { name: 100, email: 254, message: 2000 }

export function validateInquiry(input) {
  const fields = {}
  for (const [field, max] of Object.entries(limits)) {
    const value = typeof input?.[field] === 'string' ? input[field].trim() : ''
    if (!value) return { error: `Please enter your ${field}.`, field }
    if (value.length > max) return { error: `Please shorten your ${field} to ${max} characters.`, field }
    fields[field] = value
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) {
    return { error: 'Please enter a valid email address.', field: 'email' }
  }
  return { fields }
}
