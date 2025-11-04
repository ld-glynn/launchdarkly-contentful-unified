'use client';

import React, { useMemo } from "react";
import { DynamicHeroSection } from "@/components/demo/DynamicHeroSection";
import { ErrorMessage } from "@/components/demo/ErrorMessage";
import { DebugPanel } from "@/components/demo/DebugPanel";
import { useLaunchDarklyContentful } from "@/hooks/useLaunchDarklyContentful";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

// 🔑 INTEGRATION POINT: Contentful Entry ID
// This entry contains the flag metadata created by the LaunchDarkly-Contentful Marketplace App
// Replace with your actual Contentful entry ID
const FLAG_ENTRY_ID = process.env.NEXT_PUBLIC_FLAG_ENTRY_ID || "4QKrD62z6NvkshbVkBv3dB";

export default function DemoPage() {
  const user = useMemo(() => ({ key: "demo-user" }), []);
  
  const {
    entry,
    flagMetadata,
    activeVariation,
    entryId,
    loading,
    error,
    metaLoading,
    ldLoading,
    entryLoading,
  } = useLaunchDarklyContentful({
    flagEntryId: FLAG_ENTRY_ID,
    user,
  });

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading integration...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return <ErrorMessage message={error} />;
  }

  if (!entry || !flagMetadata || activeVariation === null || activeVariation === undefined) {
    return (
      <ErrorMessage 
        message={
          activeVariation === null || activeVariation === undefined
            ? `Flag not found in LaunchDarkly. Please create this flag in your LaunchDarkly project.`
            : "No content available for this variation."
        } 
      />
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <DynamicHeroSection entry={entry} />
      
      {/* Integration Info Section */}
      <section className="container mx-auto px-6 py-12">
        <Card>
          <CardHeader>
            <CardTitle>Live Integration Demo</CardTitle>
            <CardDescription>
              This content is dynamically loaded based on your LaunchDarkly flag variations
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-4 text-sm">
              <div>
                <strong className="text-foreground">Flag Key:</strong>
                <div className="text-muted-foreground font-mono mt-1">{flagMetadata.key}</div>
              </div>
              <div>
                <strong className="text-foreground">Active Variation:</strong>
                <div className="text-muted-foreground mt-1">{String(activeVariation)}</div>
              </div>
              <div>
                <strong className="text-foreground">Content Entry ID:</strong>
                <div className="text-muted-foreground font-mono mt-1">{entryId}</div>
              </div>
              <div>
                <strong className="text-foreground">Variations Available:</strong>
                <div className="text-muted-foreground mt-1">{flagMetadata.variations?.length || 0}</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Debug Panel - Shows integration status in development */}
      {process.env.NODE_ENV === 'development' && (
        <DebugPanel
          meta={flagMetadata}
          activeVariation={activeVariation}
          entryId={entryId}
          entry={entry}
          metaLoading={metaLoading}
          metaError={error && metaLoading ? error : null}
          entryLoading={entryLoading}
          entryError={error && entryLoading ? error : null}
        />
      )}
    </div>
  );
}
