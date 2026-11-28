import {
  Globe,
  Smartphone,
  Palette,
  Share2,
  TrendingUp,
  ShoppingBag,
  Layers,
} from "lucide-react";
import type { ServiceItem } from "../data/siteData";

interface ServiceIconProps {
  name: ServiceItem["iconName"];
  size?: number;
  className?: string;
}

const ICON_MAP = {
  Globe,
  Smartphone,
  Palette,
  Share2,
  TrendingUp,
  ShoppingBag,
  Layers,
} as const;

export default function ServiceIcon({ name, size = 24, className = "" }: ServiceIconProps) {
  const Icon = ICON_MAP[name];
  return <Icon size={size} className={className} aria-hidden="true" />;
}
