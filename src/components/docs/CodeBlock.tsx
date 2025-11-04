'use client';

import React from 'react';
import { cn } from '@/lib/utils';

interface CodeBlockProps {
  code: string;
  language?: string;
  className?: string;
}

export function CodeBlock({ code, language, className }: CodeBlockProps) {
  return (
    <div className={cn("relative rounded-lg overflow-hidden border border-border", className)}>
      {language && (
        <div className="px-4 py-2 bg-muted text-xs text-muted-foreground border-b border-border">
          {language}
        </div>
      )}
      <pre className="p-4 overflow-x-auto bg-code-background text-code-foreground">
        <code className="font-mono text-sm leading-relaxed">{code}</code>
      </pre>
    </div>
  );
}
