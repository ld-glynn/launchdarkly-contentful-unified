import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function ApiReferencePage() {
  return (
    <div className="container max-w-4xl py-10 px-6">
      <div className="space-y-2 mb-8 animate-fade-in">
        <h1 className="text-4xl font-bold tracking-tight bg-gradient-to-r from-cyan via-blue to-purple bg-clip-text text-transparent">
          API Reference
        </h1>
        <p className="text-xl text-muted-foreground">
          Complete API documentation
        </p>
      </div>

      <div className="space-y-8">
        <Card>
          <CardHeader>
            <CardTitle>useLaunchDarklyContentful Hook</CardTitle>
            <CardDescription>The main integration hook</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              API reference documentation coming soon. See the Usage page for examples.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
