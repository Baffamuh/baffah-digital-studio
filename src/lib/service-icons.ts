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

const icons: Record<string, LucideIcon> = {
  ai: BrainCircuit,
  code: Code,
  chart: ChartColumn,
  cloud: CloudCog,
  training: GraduationCap,
  web: PanelsTopLeft,
  cart: ShoppingCart,
  mobile: Smartphone,
};

export const serviceIcon = (key: string): LucideIcon => icons[key] ?? Code;

export const serviceIconChoices = [
  { value: "ai", label: "Brain (AI)" },
  { value: "code", label: "Code" },
  { value: "chart", label: "Chart" },
  { value: "cloud", label: "Cloud" },
  { value: "training", label: "Graduation cap" },
  { value: "web", label: "Web page" },
  { value: "cart", label: "Shopping cart" },
  { value: "mobile", label: "Phone" },
];
