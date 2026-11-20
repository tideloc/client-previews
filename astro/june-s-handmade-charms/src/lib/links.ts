export const base = import.meta.env.BASE_URL.replace(/\/$/, '');
export const nav = [
  { label: 'Shop', href: `${base}/shop/` },
  { label: 'Message June', href: `${base}/contact/` },
];
