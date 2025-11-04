import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AlertCircle } from "lucide-react";

export default function TroubleshootingPage() {
  return (
    <div className="container max-w-4xl py-10 px-6">
      <div className="space-y-2 mb-8 animate-fade-in">
        <h1 className="text-4xl font-bold tracking-tight bg-gradient-to-r from-cyan via-blue to-purple bg-clip-text text-transparent">
          Troubleshooting
        </h1>
        <p className="text-xl text-muted-foreground">
          Common issues and solutions
        </p>
      </div>

      <div className="space-y-8">
        <Alert>
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Environment Variables</AlertTitle>
          <AlertDescription>
            Make sure all required environment variables are set. Check the Configuration page for details.
          </AlertDescription>
        </Alert>

        <Card>
          <CardHeader>
            <CardTitle>Common Issues</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              Troubleshooting guide coming soon. Check the debug panel in development mode for integration status.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
