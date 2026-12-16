"use client";

import React from "react";
import { HorizontalScroller } from "./HorizontalScroller";
import { Pill } from "./Pill";
import {
  Globe,
  Map,
  LayoutDashboard,
  CalendarCheck,
  Server,
  Network,
  Box,
  Radio,
  BarChart2,
  ArrowLeftRight,
  Terminal,
  Shield,
  ScanLine,
  AlertTriangle,
  Database,
  Code2,
  Puzzle,
  RefreshCw,
  Lock,
  Paintbrush,
  Table2,
  Sparkles,
  ShieldCheck,
  Cloud,
  DollarSign,
  Bell,
  Monitor,
  Activity,
  Wifi,
  Atom,
  Building2,
  CloudLightning,
  Layers,
  Package,
  Zap,
  GitBranch,
  Globe2,
  TableProperties,
} from "lucide-react";

type LucideIcon = React.ComponentType<{ size?: number; className?: string }>;

const iconMap: Record<string, LucideIcon> = {
  // Languages / Frameworks
  "react.js": Atom,
  nextjs: Globe2,
  "express.js": Server,
  nodejs: Server,
  redux: RefreshCw,
  tailwindcss: Paintbrush,
  tanstack: Table2,

  // Infrastructure / DevOps
  docker: Box,
  microservices: Network,
  proxy: ArrowLeftRight,
  websocket: Wifi,
  "socket.io": Radio,
  "system integration": Puzzle,

  // Databases / Storage
  "prisma.io": Database,
  postgresql: Database,
  "vulnerabilities store": Database,
  clickhouse: Database,
  datalake: Layers,
  parquet: TableProperties,

  // Cloud
  azure: Cloud,
  aws: Cloud,
  gcp: Cloud,
  alibaba: Building2,
  "cross cloud": CloudLightning,
  kafka: Radio,

  // Security
  "kali linux": Terminal,
  cybersecurity: Shield,
  "realtime scan": ScanLine,
  "threat monitoring": AlertTriangle,
  "open source": Code2,
  rbac: ShieldCheck,
  auth0: Lock,

  // Observability / Performance
  grafana: BarChart2,
  "grafana k6": Activity,
  "performance monitoring": Activity,
  "alerting system": Bell,

  // Features / Concepts
  i18n: Globe,
  maps: Map,
  "user dashboard": LayoutDashboard,
  "booking system": CalendarCheck,
  "ai integration": Sparkles,
  finops: DollarSign,
  "inbrowser navigator": Monitor,
  plugins: Puzzle,

  // Misc
  git: GitBranch,
  api: Zap,
  package: Package,
};

const getIcon = (label: string): LucideIcon | null => {
  const key = label.toLowerCase().trim();
  return iconMap[key] ?? null;
};

const renderPills = (list: Array<string>) =>
  list.map((e) => {
    const Icon = getIcon(e);
    return (
      <Pill
        key={e}
        icon={Icon ? <Icon size={10} className="opacity-80" /> : undefined}
        className="shrink-0 whitespace-nowrap"
      >
        {/* keeps "C#" and ".NET" readable in the Arabic layout */}
        <bdi dir="ltr">{e}</bdi>
      </Pill>
    );
  });

export const TechStackList = ({
  list,
  scrollable = false,
  onOverflowChange,
}: {
  list: Array<string>;
  scrollable?: boolean;
  /** scrollable only: called when the row starts or stops overflowing */
  onOverflowChange?: (overflowing: boolean) => void;
}) => {
  if (scrollable)
    return (
      <HorizontalScroller
        className="gap-1.5"
        onOverflowChange={onOverflowChange}
      >
        {renderPills(list)}
      </HorizontalScroller>
    );
  return <span className="flex gap-1.5 flex-wrap">{renderPills(list)}</span>;
};
