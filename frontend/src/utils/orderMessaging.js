import { CONTACT_CONFIG } from '../data/contactConfig.js';

const EVENT_TYPE_LABELS_HY = {
  wedding: 'Հարսանիք',
  engagement: 'Նշանադրություն',
  birthday: 'Ծննդյան տարեդարձ',
  baptism: 'Մկրտություն / Կնունք',
  corporate: 'Կորպորատիվ միջոցառում',
};

const PACKAGE_LABELS_HY = {
  start: 'START (10,000 ֏)',
  elegant: 'CLASSIC (13,000 ֏)',
  signature: 'SIGNATURE (26,000 ֏)',
};

function cleanValue(val) {
  if (val === null || val === undefined) return '';
  return String(val).trim();
}

/**
 * Generates a well-formatted Armenian message containing all non-empty order form fields.
 * Used identically for both WhatsApp and Telegram handoff.
 */
export function formatOrderMessageArmenian(orderDetails) {
  const safeOrder =
    orderDetails && typeof orderDetails === 'object' ? orderDetails : {};
  const lines = ['✨ Նոր պատվեր — InvitY', ''];

  const eventType = cleanValue(safeOrder?.eventType);
  if (eventType) {
    const eventLabel = EVENT_TYPE_LABELS_HY[eventType] || eventType;
    lines.push(`🎉 Միջոցառման տեսակը՝ ${eventLabel}`);
  }

  const pkg = cleanValue(safeOrder?.package);
  if (pkg) {
    const pkgLabel = PACKAGE_LABELS_HY[pkg] || pkg;
    lines.push(`💎 Ընտրված փաթեթը՝ ${pkgLabel}`);
  }

  const isCoupleEvent = eventType === 'wedding' || eventType === 'engagement';
  const brideName = cleanValue(safeOrder?.brideName);
  const groomName = cleanValue(safeOrder?.groomName);
  const fullName = cleanValue(safeOrder?.name);

  if (isCoupleEvent && (brideName || groomName)) {
    if (brideName) {
      lines.push(`👰 Հարսնացուի անունը՝ ${brideName}`);
    }
    if (groomName) {
      lines.push(`🤵 Փեսացուի անունը՝ ${groomName}`);
    }
  } else if (fullName) {
    lines.push(`👤 Հաճախորդի անունը՝ ${fullName}`);
  }

  const phone = cleanValue(safeOrder?.phone);
  if (phone) {
    lines.push(`📞 Հեռախոսահամար՝ ${phone}`);
  }

  const email = cleanValue(safeOrder?.email);
  if (email) {
    lines.push(`📧 Էլ․ հասցե՝ ${email}`);
  }

  const preferredInvitation = cleanValue(safeOrder?.preferredInvitation);
  if (preferredInvitation) {
    lines.push(`🎨 Նախընտրած հրավիրատոմս՝ ${preferredInvitation}`);
  }

  const eventDate = cleanValue(safeOrder?.eventDate);
  if (eventDate) {
    lines.push(`📅 Միջոցառման ամսաթիվ՝ ${eventDate}`);
  }

  const eventTime = cleanValue(safeOrder?.eventTime);
  if (eventTime) {
    lines.push(`⏰ Միջոցառման ժամ՝ ${eventTime}`);
  }

  const eventLocation = cleanValue(safeOrder?.eventLocation);
  if (eventLocation) {
    lines.push(`📍 Միջոցառման վայր՝ ${eventLocation}`);
  }

  const message = cleanValue(safeOrder?.message);
  if (message) {
    lines.push(`📝 Հավելյալ նշումներ՝ ${message}`);
  }

  const orderId = cleanValue(safeOrder?.id || safeOrder?._id);
  if (orderId) {
    lines.push(`🔖 Պատվերի կոդը՝ #${orderId.slice(-6).toUpperCase()}`);
  }

  return lines.join('\n');
}

/**
 * Normalizes the WhatsApp target from CONTACT_CONFIG.whatsapp.
 * Preserves placeholders if no digits are present; otherwise strips formatting characters (+, spaces, dashes).
 */
export function getWhatsAppTarget() {
  const raw = cleanValue(CONTACT_CONFIG.whatsapp);
  const digitsOnly = raw.replace(/[^\d]/g, '');
  return digitsOnly.length > 0 ? digitsOnly : raw;
}

/**
 * Normalizes the Telegram username from CONTACT_CONFIG.telegram.
 * Removes leading "@" or "https://t.me/" if provided.
 */
export function getTelegramUsername() {
  const raw = cleanValue(CONTACT_CONFIG.telegram);
  return raw
    .replace(/^https?:\/\/(t\.me|telegram\.me)\//i, '')
    .replace(/^@+/, '')
    .replace(/\/.*$/, '');
}

/**
 * Builds the WhatsApp Click-to-Chat URL with the encoded order message.
 */
export function buildWhatsAppUrl(message) {
  const number = getWhatsAppTarget();
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

/**
 * Builds the Telegram deep link URL targeting the InvitY Telegram chat with encoded text.
 */
export function buildTelegramUrl(message) {
  const username = getTelegramUsername();
  return `https://t.me/${username}?text=${encodeURIComponent(message)}`;
}

/**
 * Copies text to clipboard with fallback for older/restricted browser contexts.
 */
export async function copyOrderMessageToClipboard(text) {
  if (!text) return false;

  if (typeof navigator !== 'undefined' && navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall back to textarea copy
    }
  }

  if (typeof document === 'undefined') return false;

  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.top = '-9999px';
    textarea.style.left = '-9999px';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}
