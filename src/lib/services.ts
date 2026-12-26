import {
  BrainCircuit,
  ChartColumn,
  CloudCog,
  Code,
  GraduationCap,
  PanelsTopLeft,
  ShoppingCart,
  Smartphone,
  type LucideIcon,
} from "lucide-react";

export type Service = { title: string; description: string; icon: LucideIcon };

export const services: Service[] = [
  {
    title: "AI Solutions",
    description: "Practical AI features and automation that help teams work smarter.",
    icon: BrainCircuit,
  },
  {
    title: "Software Development",
    description: "Custom applications and business systems shaped around how you work.",
    icon: Code,
  },
  {
    title: "Data & Analytics",
    description: "Dashboards, reporting and analysis that turn raw data into clear decisions.",
    icon: ChartColumn,
  },
  {
    title: "Cloud & Digital Solutions",
    description: "Cloud setup, migration and digital tools that keep operations connected.",
    icon: CloudCog,
  },
  {
    title: "Training & Consulting",
    description: "Guidance and hands-on training to help your people use technology well.",
    icon: GraduationCap,
  },
  {
    title: "Web Design",
    description: "Clear, responsive websites that present your brand with confidence.",
    icon: PanelsTopLeft,
  },
  {
    title: "E-commerce Development",
    description: "Online stores with smooth browsing, ordering and product management.",
    icon: ShoppingCart,
  },
  {
    title: "Mobile App Development",
    description: "Mobile apps designed to be simple, reliable and useful on the go.",
    icon: Smartphone,
  },
];
