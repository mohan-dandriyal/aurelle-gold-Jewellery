import {
  Ban,
  Crown,
  Diamond,
  Droplets,
  Eye,
  Feather,
  Gem,
  Gift,
  Hammer,
  Heart,
  Layers,
  Package,
  Shield,
  Sparkles,
  Sun,
  Users,
  type LucideIcon,
} from "lucide-react";
import type { IconName } from "@/types/template.type";

const ICONS: Record<IconName, LucideIcon> = {
  gem: Gem,
  hammer: Hammer,
  diamond: Diamond,
  eye: Eye,
  users: Users,
  gift: Gift,
  feather: Feather,
  crown: Crown,
  heart: Heart,
  droplets: Droplets,
  package: Package,
  ban: Ban,
  sparkles: Sparkles,
  sun: Sun,
  layers: Layers,
  shield: Shield,
};

interface IconProps {
  name: IconName;
  className?: string;
}

/** Renders a JSON-configured icon name as a Lucide icon. */
export default function Icon({ name, className }: IconProps) {
  const Component = ICONS[name] ?? Gem;
  return <Component className={className} strokeWidth={1.25} aria-hidden="true" />;
}
