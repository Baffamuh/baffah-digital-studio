import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";

export type ContactSettings = {
  contact_email: string;
  phone: string;
  whatsapp: string;
  address: string;
};

export function contactMethods({ contact_email, phone, whatsapp, address }: ContactSettings) {
  return [
    whatsapp && { icon: MessageCircle, label: "WhatsApp", href: `https://wa.me/${whatsapp}` },
    phone && { icon: Phone, label: phone, href: `tel:${phone.replace(/\s/g, "")}` },
    contact_email && { icon: Mail, label: contact_email, href: `mailto:${contact_email}` },
    address && { icon: MapPin, label: address, href: null },
  ].filter((method) => !!method);
}
