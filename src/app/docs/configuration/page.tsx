import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CodeBlock } from "@/components/docs/CodeBlock";

export default function ConfigurationPage() {
  return (
    <div className="container max-w-4xl py-10 px-6">
      <div className="space-y-2 mb-8 animate-fade-in">
        <h1 className="text-4xl font-bold tracking-tight bg-gradient-to-r from-cyan via-blue to-purple bg-clip-text text-transparent">
          Configuration
        </h1>
        <p className="text-xl text-muted-foreground">
          Configure the integration to work with your setup
        </p>
      </div>

      <div className="space-y-8">
        <section>
          <h2 className="text-2xl font-semibold mb-4">Environment Variables</h2>
          <Card>
            <CardHeader>
              <CardTitle>Required Variables</CardTitle>
            </CardHeader>
            <CardContent>
              <CodeBlock 
                code={`NEXT_PUBLIC_LD_CLIENT_SIDE_ID=your_client_side_id
NEXT_PUBLIC_CONTENTFUL_SPACE_ID=your_space_id
NEXT_PUBLIC_CONTENTFUL_ACCESS_TOKEN=your_access_token`}
                language="bash"
              />
            </CardContent>
          </Card>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">Basic Configuration</h2>
          <Card>
            <CardContent className="pt-6">
              <p className="text-muted-foreground">
                Configuration details coming soon. See the Getting Started guide for initial setup.
              </p>
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  );
}
