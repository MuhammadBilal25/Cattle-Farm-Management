export const supportEmail = 'support@cattlefarm.com';

export const supportEmailLink = (subject, body = '') =>
    `mailto:${supportEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
