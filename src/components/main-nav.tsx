"use client";

import { usePathname } from "next/navigation";
import {
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from "@/components/ui/sidebar";
import {
  LayoutDashboard,
  BookHeart,
  Sparkles,
  BrainCircuit,
  Music,
  HeartPulse,
  CalendarCheck,
  Gamepad2,
  Map,
  Mic,
  Languages,
} from "lucide-react";
import Link from "next/link";

const links = [
  { href: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
  { href: "/journal", icon: BookHeart, label: "Dream Journal" },
  { href: "/storyteller", icon: Sparkles, label: "Mood Storyteller" },
  { href: "/predictor", icon: BrainCircuit, label: "Stress Predictor" },
  { href: "/soundscapes", icon: Music, label: "Soundscapes" },
  { href: "/exercises", icon: HeartPulse, label: "Wellness Exercises" },
  { href: "/planner", icon: CalendarCheck, label: "Self-Care Planner" },
  { href: "/games", icon: Gamepad2, label: "Stress Relief Games" },
  { href: "/mood-map", icon: Map, label: "Community Mood Map" },
  { href: "/voice-mood", icon: Mic, label: "Voice Analysis" },
  { href: "/translator", icon: Languages, label: "Multilingual Support" },
];

export function MainNav() {
  const pathname = usePathname();

  return (
    <SidebarMenu>
      {links.map((link) => (
        <SidebarMenuItem key={link.href}>
          <SidebarMenuButton
            asChild
            isActive={pathname === link.href || (link.href !== "/dashboard" && pathname.startsWith(link.href))}
            className="font-headline"
          >
            <Link href={link.href}>
              <link.icon className="shrink-0" />
              <span>{link.label}</span>
            </Link>
          </SidebarMenuButton>
        </SidebarMenuItem>
      ))}
    </SidebarMenu>
  );
}
