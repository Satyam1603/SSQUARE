/**
 * Submits form data directly to Netlify Forms via AJAX without leaving the page.
 * @param {string} formName - Must match the hidden form name in index.html.
 * @param {Record<string, string>} fields - Key/value pairs of form fields.
 */
export async function submitNetlifyForm(formName, fields) {
  const body = new URLSearchParams({
    'form-name': formName,
    ...fields,
  }).toString();

  const response = await fetch('/', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body,
  });

  if (!response.ok) {
    throw new Error(`Form submission failed with status ${response.status}`);
  }
}
