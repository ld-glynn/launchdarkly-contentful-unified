import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Quote, Target, Users, Zap } from 'lucide-react';

export default function PositioningPage() {
  const positioning = [
    {
      audience: "Content Teams",
      quote: "Create and launch experiments directly in Contentful — no code, no waiting for deploys, full control over timing.",
      icon: Users,
      color: "cyan"
    },
    {
      audience: "Engineering Teams",
      quote: "One-time integration setup, then step back. Content teams self-serve within governed workflows — freeing you to build features.",
      icon: Zap,
      color: "blue"
    },
    {
      audience: "Business Leaders",
      quote: "70-90% faster experiments, 20-30% less engineering overhead, 3-4x more learning per quarter.",
      icon: Target,
      color: "purple"
    }
  ];

  return (
    <div className="container max-w-6xl py-10 px-6">
      <div className="space-y-2 mb-8 animate-fade-in">
        <Badge variant="blue">Strategic Value</Badge>
        <h1 className="text-4xl font-bold tracking-tight bg-gradient-to-r from-blue via-purple to-cyan bg-clip-text text-transparent">
          Sales & Marketing Positioning
        </h1>
        <p className="text-xl text-muted-foreground">
          Key messaging and positioning for enablement
        </p>
      </div>

      <div className="space-y-8">
        {/* Audience Positioning */}
        <section>
          <h2 className="text-2xl font-semibold mb-6">Audience-Specific Positioning</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {positioning.map((item, index) => (
              <Card key={index} className={`border-l-4 border-l-${item.color} hover:border-${item.color}/50 transition-all`}>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <item.icon className={`h-5 w-5 text-${item.color}`} />
                    {item.audience}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-start gap-2">
                    <Quote className={`h-5 w-5 text-${item.color} mt-1 flex-shrink-0`} />
                    <p className="text-muted-foreground italic">"{item.quote}"</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Key Differentiators */}
        <section>
          <h2 className="text-2xl font-semibold mb-6">What Makes This Integration Unique</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <Card>
              <CardHeader>
                <CardTitle>Minimal Setup Time</CardTitle>
                <CardDescription>Under 1 hour for initial connection and first experiment</CardDescription>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Governed Self-Service</CardTitle>
                <CardDescription>Content teams move fast within engineering-defined guardrails</CardDescription>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Production-Ready Safety</CardTitle>
                <CardDescription>Gradual rollouts, instant rollback, full audit trails</CardDescription>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Works with Existing Workflows</CardTitle>
                <CardDescription>Integrates with your current Contentful and LaunchDarkly usage</CardDescription>
              </CardHeader>
            </Card>
          </div>
        </section>

        {/* Time to Value */}
        <Card className="bg-card border-border border-l-4 border-l-green">
          <CardHeader>
            <CardTitle className="text-2xl">Time to Value</CardTitle>
            <CardDescription>Compare Marketplace App integration vs custom implementation</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold mb-3 text-green">With Marketplace App</h3>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-start gap-2">
                    <span className="text-green">✓</span>
                    <span><strong>Initial Setup:</strong> 30-45 minutes</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green">✓</span>
                    <span><strong>First Integration:</strong> 30-60 minutes</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green">✓</span>
                    <span><strong>First Experiment:</strong> 1-2 hours</span>
                  </li>
                  <li className="flex items-start gap-2 pt-2">
                    <strong className="text-green">Total: Under 3 hours to production</strong>
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold mb-3 text-muted-foreground">Custom Implementation</h3>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-start gap-2">
                    <span className="text-muted-foreground">•</span>
                    <span><strong>Research & Planning:</strong> 2-4 hours</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-muted-foreground">•</span>
                    <span><strong>Build Integration:</strong> 8-16 hours</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-muted-foreground">•</span>
                    <span><strong>Test & Deploy:</strong> 4-8 hours</span>
                  </li>
                  <li className="flex items-start gap-2 pt-2">
                    <strong className="text-muted-foreground">Total: 14-28 hours (5-10x longer)</strong>
                  </li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
