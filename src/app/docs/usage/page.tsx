import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CodeBlock } from "@/components/docs/CodeBlock";

export default function UsagePage() {
  return (
    <div className="container max-w-4xl py-10 px-6">
      <div className="space-y-2 mb-8 animate-fade-in">
        <h1 className="text-4xl font-bold tracking-tight bg-gradient-to-r from-cyan via-blue to-purple bg-clip-text text-transparent">
          Usage
        </h1>
        <p className="text-xl text-muted-foreground">
          How to use the integration in your application
        </p>
      </div>

      <div className="space-y-8">
        <section>
          <h2 className="text-2xl font-semibold mb-4">Basic Usage</h2>
          <Card>
            <CardContent className="pt-6">
              <CodeBlock 
                code={`import { useLaunchDarklyContentful } from '@/hooks/useLaunchDarklyContentful';

function MyComponent() {
  const { entry, loading, error } = useLaunchDarklyContentful({
    flagEntryId: "your-contentful-entry-id",
    user: { key: "user-123" }
  });

  if (loading) return <Loading />;
  if (error) return <Error message={error} />;
  
  return <div>{entry?.fields.headline}</div>;
}`}
                language="typescript"
              />
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  );
}
