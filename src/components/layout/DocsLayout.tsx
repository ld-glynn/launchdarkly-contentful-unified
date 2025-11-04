'use client';

import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { Menu } from "lucide-react";

interface DocsLayoutProps {
  children: React.ReactNode;
  sidebar: React.ReactNode;
}

export function DocsLayout({ children, sidebar }: DocsLayoutProps) {
  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-background">
        {sidebar}
        
        <div className="flex-1 flex flex-col">
          <header className="sticky top-0 z-10 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="flex h-14 items-center gap-4 px-6">
              <SidebarTrigger className="hover:bg-muted">
                <Menu className="h-5 w-5" />
              </SidebarTrigger>
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-blue to-cyan flex items-center justify-center">
                  <span className="text-white font-bold text-sm">LD</span>
                </div>
                <h1 className="text-lg font-semibold bg-gradient-to-r from-blue to-cyan bg-clip-text text-transparent">
                  LaunchDarkly
                </h1>
              </div>
            </div>
          </header>

          <main className="flex-1">
            {children}
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
