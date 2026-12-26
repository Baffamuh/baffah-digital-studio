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
