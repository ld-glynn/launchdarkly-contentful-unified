import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";

export default function ExamplesPage() {
  return (
    <div className="container max-w-4xl py-10 px-6">
      <div className="space-y-2 mb-8 animate-fade-in">
        <h1 className="text-4xl font-bold tracking-tight bg-gradient-to-r from-cyan via-blue to-purple bg-clip-text text-transparent">
          Examples
        </h1>
        <p className="text-xl text-muted-foreground">
          Code examples and use cases
        </p>
      </div>

      <div className="space-y-8">
        <Card className="hover:border-primary/50 transition-all cursor-pointer group">
          <Link href="/demo">
            <CardHeader>
              <CardTitle className="group-hover:text-cyan transition-colors">
                Live Demo →
              </CardTitle>
              <CardDescription>
                See the integration in action with a working example
              </CardDescription>
            </CardHeader>
          </Link>
        </Card>
      </div>
    </div>
  );
}
