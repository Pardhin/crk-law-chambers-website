import {
  Scale,
  FileText,
  Landmark,
  ShieldCheck,
  FileSearch,
  MessageSquare,
  Search,
  Layers,
  Compass,
  CheckCircle2,
} from 'lucide-react';

const ICON_MAP = {
  Scale,
  FileText,
  Landmark,
  ShieldCheck,
  FileSearch,
  MessageSquare,
  Search,
  Layers,
  Compass,
  CheckCircle2,
};

export function GoldIcon({ name, className = 'w-4 h-4 text-[#DCA04F]' }) {
  const Icon = ICON_MAP[name] || Scale;
  return <Icon className={className} strokeWidth={1.5} aria-hidden="true" />;
}
