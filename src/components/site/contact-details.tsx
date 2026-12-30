import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";

export type ContactSettings = {
  contact_email: string;
  phone: string;
  whatsapp: string;
  address: string;
};

/** `external` links open in a new tab, so visitors keep the website open. */
export function contactMethods({ contact_email, phone, whatsapp, address }: ContactSettings) {
  return [
    whatsapp && {
      icon: MessageCircle,
      label: "WhatsApp",
      href: `https://wa.me/${whatsapp}`,
      external: true,
    },
    phone && {
      icon: Phone,
      label: phone,
      href: `tel:${phone.replace(/\s/g, "")}`,
      external: false,
    },
    contact_email && {
      icon: Mail,
      label: contact_email,
      href: `mailto:${contact_email}`,
      external: false,
    },
    address && { icon: MapPin, label: address, href: null, external: false },
  ].filter((method) => !!method);
}
