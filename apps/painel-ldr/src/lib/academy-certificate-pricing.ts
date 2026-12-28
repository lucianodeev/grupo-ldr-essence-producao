export const ACADEMY_CERTIFICATE_PRICES = {
  BRL: 3990,
  EUR: 990,
} as const;

export type AcademyCertificateCurrency = keyof typeof ACADEMY_CERTIFICATE_PRICES;
