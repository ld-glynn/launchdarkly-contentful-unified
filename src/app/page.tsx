import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Rocket, BookOpen, Play, TrendingUp } from 'lucide-react';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="container mx-auto px-6 py-20">
        <div className="text-center space-y-6 max-w-4xl mx-auto">
          <h1 className="text-5xl font-bold tracking-tight bg-gradient-to-r from-blue via-purple to-cyan bg-clip-text text-transparent">
            LaunchDarkly-Contentful Integration
          </h1>
          <p className="text-xl text-muted-foreground">
            Customer-ready proof of concept and comprehensive documentation for the LaunchDarkly-Contentful integration
          </p>
          <div className="flex gap-4 justify-center pt-6">
            <Button asChild size="lg" className="gradient-blue">
              <Link href="/demo">
                <Play className="mr-2 h-5 w-5" />
                View Demo
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/docs">
                <BookOpen className="mr-2 h-5 w-5" />
                Read Docs
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Quick Links */}
      <section className="container mx-auto px-6 py-12">
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          <Card className="hover:border-primary/50 transition-all">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-cyan" />
                Strategic Value
              </CardTitle>
              <CardDescription>
                Business benefits, ROI, and positioning for sales and marketing teams
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild variant="ghost">
                <Link href="/strategic">Explore →</Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="hover:border-primary/50 transition-all">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="h-5 w-5 text-blue" />
                Documentation
              </CardTitle>
              <CardDescription>
                Complete technical documentation and implementation guides
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild variant="ghost">
                <Link href="/docs">Read Docs →</Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="hover:border-primary/50 transition-all">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Play className="h-5 w-5 text-purple" />
                Live Demo
              </CardTitle>
              <CardDescription>
                Interactive proof of concept showcasing the integration in action
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild variant="ghost">
                <Link href="/demo">Try Demo →</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
