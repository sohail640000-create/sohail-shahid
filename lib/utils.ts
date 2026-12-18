export function formatPhoneForLink(phone: string): string {
  return `tel:+92${phone.replace(/\D/g, "").replace(/^0/, "")}`;
}

export function getSiteUrl(): URL {
  const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL;
  return new URL(configuredUrl ?? "http://localhost:3000");
}
