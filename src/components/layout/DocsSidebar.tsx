'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  BookOpen, 
  Rocket, 
  Settings, 
  Code, 
  FileText, 
  AlertCircle,
  Home,
  Target,
  Briefcase,
  TrendingUp,
  Play
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";

const strategicItems = [
  { title: "Overview", url: "/strategic", icon: Home },
  { title: "Business Value", url: "/strategic/business-value", icon: TrendingUp },
  { title: "Use Cases", url: "/strategic/use-cases", icon: Briefcase },
  { title: "Positioning", url: "/strategic/positioning", icon: Target },
];

const docsItems = [
  { title: "Getting Started", url: "/docs/getting-started", icon: Rocket },
  { title: "Configuration", url: "/docs/configuration", icon: Settings },
  { title: "Usage", url: "/docs/usage", icon: BookOpen },
  { title: "API Reference", url: "/docs/api-reference", icon: Code },
  { title: "Examples", url: "/docs/examples", icon: FileText },
  { title: "Troubleshooting", url: "/docs/troubleshooting", icon: AlertCircle },
];

const demoItems = [
  { title: "Interactive Demo", url: "/demo", icon: Play },
  { title: "Products", url: "/demo/products", icon: FileText },
  { title: "Pricing", url: "/demo/pricing", icon: FileText },
];

export function DocsSidebar() {
  const pathname = usePathname();

  const isActive = (url: string) => pathname === url || pathname?.startsWith(url + '/');

  return (
    <Sidebar className="border-r border-sidebar-border">
      <SidebarContent>
        <div className="px-6 py-5 border-b border-sidebar-border">
          <h2 className="text-lg font-semibold text-foreground bg-gradient-to-r from-cyan to-blue bg-clip-text text-transparent">
            Contentful Integration
          </h2>
          <p className="text-sm text-muted-foreground mt-1">
            Documentation & Guides
          </p>
        </div>

        <SidebarGroup>
          <SidebarGroupLabel>Strategic Value</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {strategicItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild isActive={isActive(item.url)}>
                    <Link href={item.url}>
                      <item.icon className="h-4 w-4" />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel>Documentation</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {docsItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild isActive={isActive(item.url)}>
                    <Link href={item.url}>
                      <item.icon className="h-4 w-4" />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel>Live Demo</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {demoItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild isActive={isActive(item.url)}>
                    <Link href={item.url}>
                      <item.icon className="h-4 w-4" />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
