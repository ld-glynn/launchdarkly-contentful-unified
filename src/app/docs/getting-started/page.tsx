import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { CodeBlock } from "@/components/docs/CodeBlock";
import { AlertCircle, CheckCircle2 } from "lucide-react";

export default function GettingStartedPage() {
  return (
    <div className="container max-w-4xl py-10 px-6">
      <div className="space-y-2 mb-8 animate-fade-in">
        <h1 className="text-4xl font-bold tracking-tight bg-gradient-to-r from-cyan via-blue to-purple bg-clip-text text-transparent">
          Getting Started
        </h1>
        <p className="text-xl text-muted-foreground">
          Set up the Contentful to LaunchDarkly integration in minutes
        </p>
      </div>

      <div className="prose prose-invert max-w-none space-y-8">
        <Alert className="border-cyan/50 bg-cyan/10">
          <AlertCircle className="h-4 w-4 text-cyan" />
          <AlertTitle>Prerequisites</AlertTitle>
          <AlertDescription>
            Before you begin, make sure you have:
            <ul className="mt-2 space-y-1 list-disc list-inside">
              <li>A Contentful account with API access</li>
              <li>A LaunchDarkly account with SDK access</li>
              <li>Node.js 16+ installed</li>
            </ul>
          </AlertDescription>
        </Alert>

        <section className="animate-fade-in">
          <h2 className="text-2xl font-semibold mb-4 bg-gradient-to-r from-pink to-magenta bg-clip-text text-transparent">Step 1: Install the Marketplace App</h2>
          <p className="text-muted-foreground mb-4">
            The LaunchDarkly-Contentful Marketplace App handles the integration setup automatically.
          </p>
          
          <Card className="bg-card border-border border-l-4 border-l-blue">
            <CardHeader>
              <CardTitle className="text-lg">Installation Steps</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <p className="text-sm font-semibold">1. Go to Contentful Marketplace</p>
                <p className="text-sm text-muted-foreground">Navigate to your Contentful space and open the Marketplace</p>
              </div>
              <div className="space-y-2">
                <p className="text-sm font-semibold">2. Find LaunchDarkly Integration</p>
                <p className="text-sm text-muted-foreground">Search for "LaunchDarkly" and click Install</p>
              </div>
              <div className="space-y-2">
                <p className="text-sm font-semibold">3. Configure Connection</p>
                <p className="text-sm text-muted-foreground">Enter your LaunchDarkly API credentials</p>
              </div>
              <div className="space-y-2">
                <p className="text-sm font-semibold">4. Start Creating Flag Metadata</p>
                <p className="text-sm text-muted-foreground">Create your first flag mapping entry in Contentful</p>
              </div>
            </CardContent>
          </Card>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4 bg-gradient-to-r from-blue to-cyan bg-clip-text text-transparent">Step 2: Set Up Your Application</h2>
          
          <Card className="bg-card border-border mb-4 border-l-4 border-l-cyan">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <span className="text-cyan">📦</span> Install Dependencies
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="bg-code-background rounded-lg p-4 font-mono text-sm">
                <div className="text-muted-foreground mb-2">npm</div>
                <div className="text-foreground">npm install launchdarkly-js-client-sdk contentful</div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card border-border border-l-4 border-l-purple">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <span className="text-purple">⚙️</span> Environment Variables
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="bg-code-background rounded-lg p-4 font-mono text-sm space-y-2">
                <div className="text-foreground">NEXT_PUBLIC_LD_CLIENT_SIDE_ID=your_client_side_id</div>
                <div className="text-foreground">NEXT_PUBLIC_CONTENTFUL_SPACE_ID=your_space_id</div>
                <div className="text-foreground">NEXT_PUBLIC_CONTENTFUL_ACCESS_TOKEN=your_access_token</div>
              </div>
            </CardContent>
          </Card>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4 bg-gradient-to-r from-green to-teal bg-clip-text text-transparent">Step 3: Use the Integration Hook</h2>
          <Card className="bg-card border-border border-l-4 border-l-green">
            <CardHeader>
              <CardTitle className="text-lg">Basic Usage</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="bg-code-background rounded-lg p-4 font-mono text-sm overflow-x-auto">
                <pre className="text-foreground">{`import { useLaunchDarklyContentful } from '@/hooks/useLaunchDarklyContentful';

function MyComponent() {
  const { entry, loading, error } = useLaunchDarklyContentful({
    flagEntryId: "your-contentful-entry-id",
    user: { key: "user-123" }
  });

  if (loading) return <Loading />;
  if (error) return <Error message={error} />;
  
  return <div>{entry?.fields.headline}</div>;
}`}</pre>
              </div>
            </CardContent>
          </Card>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">Next Steps</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <Card className="hover:border-cyan transition-all cursor-pointer group">
              <CardHeader>
                <CardTitle className="text-lg group-hover:text-cyan transition-colors">Configuration →</CardTitle>
                <CardDescription>
                  Learn about all available configuration options
                </CardDescription>
              </CardHeader>
            </Card>
            <Card className="hover:border-purple transition-all cursor-pointer group">
              <CardHeader>
                <CardTitle className="text-lg group-hover:text-purple transition-colors">Usage Examples →</CardTitle>
                <CardDescription>
                  See real-world examples and patterns
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </section>
      </div>
    </div>
  );
}
