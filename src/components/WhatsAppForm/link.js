/** @param {string} phone @param {string | null} [message] */
export function whatsappLink(phone, message) {
  const digits = phone.trim().replace(/^\+/, '').replace(/[\s().-]/g, '');
  if (!/^[1-9]\d{7,14}$/.test(digits)) return null;
  const url = new URL(digits, 'https://wa.me/');
  if (message) url.searchParams.set('text', message);
  return url.href;
}
