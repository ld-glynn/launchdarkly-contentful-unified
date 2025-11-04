import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';
import { Rocket, Settings, BookOpen, Code, FileText, AlertCircle } from 'lucide-react';

export default function DocsPage() {
  const docs = [
    {
      title: "Getting Started",
      description: "Step-by-step guide to set up the integration",
      href: "/docs/getting-started",
      icon: Rocket,
    },
    {
      title: "Configuration",
      description: "Learn about all available configuration options",
      href: "/docs/configuration",
      icon: Settings,
    },
    {
      title: "Usage",
      description: "How to use the integration in your application",
      href: "/docs/usage",
      icon: BookOpen,
    },
    {
      title: "API Reference",
      description: "Complete API documentation",
      href: "/docs/api-reference",
      icon: Code,
    },
    {
      title: "Examples",
      description: "Code examples and use cases",
      href: "/docs/examples",
      icon: FileText,
    },
    {
      title: "Troubleshooting",
      description: "Common issues and solutions",
      href: "/docs/troubleshooting",
      icon: AlertCircle,
    },
  ];

  return (
    <div className="container max-w-6xl py-10 px-6">
      <div className="space-y-2 mb-8 animate-fade-in">
        <h1 className="text-4xl font-bold tracking-tight bg-gradient-to-r from-blue via-purple to-cyan bg-clip-text text-transparent">
          Documentation
        </h1>
        <p className="text-xl text-muted-foreground">
          Complete guide to the LaunchDarkly-Contentful integration
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {docs.map((doc) => (
          <Card key={doc.href} className="hover:border-primary/50 transition-all cursor-pointer group">
            <Link href={doc.href}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 group-hover:text-cyan transition-colors">
                  <doc.icon className="h-5 w-5" />
                  {doc.title}
                </CardTitle>
                <CardDescription>{doc.description}</CardDescription>
              </CardHeader>
            </Link>
          </Card>
        ))}
      </div>
    </div>
  );
}
