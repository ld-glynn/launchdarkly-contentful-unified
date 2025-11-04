'use client';

import React, { useMemo } from 'react';
import { Button } from "@/components/ui/button";
import type { ContentfulEntry } from '@/hooks/useContentfulEntry';

interface DynamicHeroSectionProps {
  entry: ContentfulEntry;
}

export const DynamicHeroSection: React.FC<DynamicHeroSectionProps> = React.memo(({ entry }) => {
  const { headline, ctaText, bodyText, image } = entry.fields;
  
  const contentString = useMemo(() => {
    return bodyText?.content?.[0]?.content?.[0]?.value || 
           bodyText || 
           "Transform your business with our powerful solutions.";
  }, [bodyText]);
  
  const imageUrl = useMemo(() => {
    if (!image?.fields?.file?.url) return undefined;
    return image.fields.file.url.startsWith('//') 
      ? `https:${image.fields.file.url}` 
      : image.fields.file.url;
  }, [image]);

  return (
    <section 
      className="relative min-h-[600px] flex items-center justify-center overflow-hidden bg-gradient-to-br from-background via-blue/10 to-purple/10"
      style={
        imageUrl ? {
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.5)), url(${imageUrl})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        } : undefined
      }
    >
      <div className="container mx-auto px-6 py-20 text-center z-10 max-w-4xl">
        <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight bg-gradient-to-r from-foreground via-blue to-cyan bg-clip-text text-transparent">
          {headline || "Transform Your Business"}
        </h1>
        
        <p className="text-xl md:text-2xl mb-8 text-muted-foreground max-w-2xl mx-auto leading-relaxed">
          {contentString}
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          {ctaText && (
            <Button size="lg" className="text-lg px-8">
              {ctaText}
            </Button>
          )}
          <Button variant="outline" size="lg" className="text-lg px-8">
            Learn More
          </Button>
        </div>
      </div>
    </section>
  );
}, (prevProps, nextProps) => {
  return prevProps.entry?.sys?.id === nextProps.entry?.sys?.id;
});

DynamicHeroSection.displayName = 'DynamicHeroSection';
