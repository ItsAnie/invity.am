const API_BASE_URL = import.meta.env.VITE_API_URL || '';

function normalizeInvitationImage(url) {
  if (!url || typeof url !== 'string') return url;
  if (/elaris-am\.vercel\.app\/assets\/framy-img1/i.test(url)) {
    return '/invitations/framy-img1.png';
  }
  if (/elaris-am\.vercel\.app\/assets\/framy-img2/i.test(url)) {
    return '/invitations/framy-img2.png';
  }
  return url;
}

async function parseJsonSafely(response) {
  const contentType = response.headers.get('content-type') || '';
  const text = await response.text();
  if (!text) return {};
  if (!contentType.includes('application/json') && text.trim().startsWith('<')) {
    return {};
  }
  try {
    return JSON.parse(text);
  } catch {
    return {};
  }
}

/**
 * Fetch all invitations from backend with optional category filter
 */
export async function fetchInvitations(category = '') {
  try {
    const url = category && category !== 'all'
      ? `${API_BASE_URL}/api/invitations?category=${encodeURIComponent(category)}`
      : `${API_BASE_URL}/api/invitations`;

    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Failed to fetch invitations: ${response.status}`);
    }
    const data = await parseJsonSafely(response);
    const items = Array.isArray(data.data) ? data.data : [];
    return items.map((item) => ({
      ...item,
      image: normalizeInvitationImage(item.image),
    }));
  } catch (error) {
    console.error('API error:', error);
    throw error;
  }
}

/**
 * Submit an invitation order to backend
 */
export async function submitOrder(orderData) {
  const response = await fetch(`${API_BASE_URL}/api/orders`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(orderData),
  });

  const result = await parseJsonSafely(response);
  if (!response.ok) {
    throw new Error(
      result.error || `Failed to submit order (${response.status})`
    );
  }
  return result;
}

/**
 * Submit contact inquiry to backend
 */
export async function submitContact(contactData) {
  const response = await fetch(`${API_BASE_URL}/api/contact`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(contactData),
  });

  const result = await parseJsonSafely(response);
  if (!response.ok) {
    throw new Error(
      result.error || `Failed to send message (${response.status})`
    );
  }
  return result;
}
