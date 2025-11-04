'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from '@/components/ui/badge';

interface DebugPanelProps {
  meta: any;
  activeVariation: string | boolean | null;
  entryId: string | undefined;
  entry: any;
  metaLoading: boolean;
  metaError: string | null;
  entryLoading: boolean;
  entryError: string | null;
}

export const DebugPanel: React.FC<DebugPanelProps> = ({
  meta,
  activeVariation,
  entryId,
  entry,
  metaLoading,
  metaError,
  entryLoading,
  entryError,
}) => {
  if (process.env.NODE_ENV === 'production') {
    return null;
  }

  return (
    <div className="fixed bottom-4 right-4 w-96 max-h-96 overflow-y-auto z-50">
      <Card className="bg-card border-border shadow-lg">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm flex items-center gap-2">
            <span>🐛</span> Integration Debug
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-xs">
          <div>
            <strong className="text-foreground">Flag Metadata:</strong>
            <div className="ml-2 mt-1">
              {metaLoading ? (
                <Badge variant="secondary">Loading...</Badge>
              ) : metaError ? (
                <Badge variant="destructive">Error: {metaError}</Badge>
              ) : meta ? (
                <Badge variant="green">✅ Loaded</Badge>
              ) : (
                <Badge variant="destructive">❌ Not loaded</Badge>
              )}
            </div>
            {meta && (
              <div className="ml-2 mt-2 text-muted-foreground space-y-1">
                <div>Key: <code className="text-cyan">{meta.key}</code></div>
                <div>Variations: {meta.variations?.length || 0}</div>
              </div>
            )}
          </div>

          <div>
            <strong className="text-foreground">LaunchDarkly Variation:</strong>
            <div className="ml-2 mt-1">
              {activeVariation !== null && activeVariation !== undefined ? (
                <Badge variant="blue">✅ {String(activeVariation)}</Badge>
              ) : (
                <Badge variant="destructive">❌ Not loaded</Badge>
              )}
            </div>
          </div>

          <div>
            <strong className="text-foreground">Content Entry:</strong>
            <div className="ml-2 mt-1">
              {entryLoading ? (
                <Badge variant="secondary">Loading...</Badge>
              ) : entryError ? (
                <Badge variant="destructive">Error: {entryError}</Badge>
              ) : entry ? (
                <Badge variant="green">✅ Loaded</Badge>
              ) : (
                <Badge variant="destructive">❌ Not loaded</Badge>
              )}
            </div>
            {entryId && (
              <div className="ml-2 mt-2 text-muted-foreground">
                Entry ID: <code className="text-cyan text-xs">{entryId}</code>
              </div>
            )}
          </div>

          <div>
            <strong className="text-foreground">Environment:</strong>
            <div className="ml-2 mt-2 text-muted-foreground space-y-1">
              <div>LD Client ID: {process.env.NEXT_PUBLIC_LD_CLIENT_SIDE_ID ? <Badge variant="green" className="ml-2">Set</Badge> : <Badge variant="destructive" className="ml-2">Missing</Badge>}</div>
              <div>Contentful Space: {process.env.NEXT_PUBLIC_CONTENTFUL_SPACE_ID ? <Badge variant="green" className="ml-2">Set</Badge> : <Badge variant="destructive" className="ml-2">Missing</Badge>}</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
