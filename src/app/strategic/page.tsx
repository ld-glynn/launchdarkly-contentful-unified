import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CheckCircle2, TrendingUp, Zap, Users, Shield, Target } from 'lucide-react';
import Link from 'next/link';

export default function StrategicOverviewPage() {
  return (
    <div className="container max-w-6xl py-10 px-6">
      <div className="space-y-2 mb-8 animate-fade-in">
        <div className="flex items-center gap-2 mb-2">
          <Badge variant="blue">Strategic Value</Badge>
        </div>
        <h1 className="text-4xl font-bold tracking-tight bg-gradient-to-r from-blue via-purple to-cyan bg-clip-text text-transparent">
          LaunchDarkly-Contentful Integration
        </h1>
        <p className="text-xl text-muted-foreground">
          Strategic positioning and business value for sales, marketing, and product teams
        </p>
      </div>

      <div className="space-y-8">
        {/* Executive Summary */}
        <Card className="bg-card border-border border-l-4 border-l-cyan">
          <CardHeader>
            <CardTitle className="text-2xl">Executive Summary</CardTitle>
            <CardDescription>
              Eliminate the developer bottleneck in content experimentation — safely and sustainably
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-muted-foreground leading-relaxed">
              <strong className="text-foreground">Marketing and content teams can now create, test, and iterate on dynamic content directly in Contentful</strong>, 
              while LaunchDarkly manages rollouts, targeting, and instant rollbacks — all without code changes or deployments.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Most teams see a <strong className="text-foreground">70–90% reduction in turnaround time</strong> for content updates and experiments. 
              Engineering effort shifts from repetitive support work to higher-value product initiatives. Content teams gain autonomy without sacrificing governance or performance.
            </p>
          </CardContent>
        </Card>

        {/* Core Benefits */}
        <section>
          <h2 className="text-2xl font-semibold mb-6 bg-gradient-to-r from-purple to-pink bg-clip-text text-transparent">
            Core Benefits
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="hover:border-cyan/50 transition-all">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="h-5 w-5 text-cyan" />
                  Faster Iteration, Same Governance
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Launch or update content experiments in hours instead of days. Content editors manage variations safely within approved workflows.
                </p>
                <div className="text-2xl font-bold text-cyan">
                  70-90%
                </div>
                <div className="text-xs text-muted-foreground">Faster time-to-launch</div>
              </CardContent>
            </Card>

            <Card className="hover:border-blue/50 transition-all">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-blue" />
                  Refocus Engineering Time
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  One-time integration setup, then content teams operate independently. Engineering workload on content changes typically drops by 20-30%.
                </p>
                <div className="text-2xl font-bold text-blue">
                  ~20 hrs
                </div>
                <div className="text-xs text-muted-foreground">Saved per month</div>
              </CardContent>
            </Card>

            <Card className="hover:border-purple/50 transition-all">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5 text-purple" />
                  Empowered Non-Technical Teams
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Content teams manage flag-to-content relationships directly in the CMS. Engineers retain control of underlying logic and data contracts.
                </p>
                <div className="text-2xl font-bold text-purple">
                  Up to 80%
                </div>
                <div className="text-xs text-muted-foreground">Self-service updates</div>
              </CardContent>
            </Card>

            <Card className="hover:border-green/50 transition-all">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-5 w-5 text-green" />
                  Continuous, Safe Experimentation
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  LaunchDarkly's rollout controls enable gradual exposure and instant rollback. Contentful manages content integrity and approvals.
                </p>
                <div className="text-2xl font-bold text-green">
                  3-4x
                </div>
                <div className="text-xs text-muted-foreground">More experiments per quarter</div>
              </CardContent>
            </Card>

            <Card className="hover:border-pink/50 transition-all">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-5 w-5 text-pink" />
                  Lower Operational Risk
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Instantly revert changes using LaunchDarkly flags — no deploys or code reversions required. Full visibility and audit trails maintained.
                </p>
                <div className="text-2xl font-bold text-pink">
                  50-75%
                </div>
                <div className="text-xs text-muted-foreground">Faster rollback response</div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Quick Links */}
        <section>
          <h2 className="text-2xl font-semibold mb-6">Explore Further</h2>
          <div className="grid md:grid-cols-3 gap-4">
            <Link href="/strategic/business-value">
              <Card className="hover:border-primary/50 transition-all cursor-pointer group">
                <CardHeader>
                  <CardTitle className="group-hover:text-cyan transition-colors">
                    Business Value →
                  </CardTitle>
                  <CardDescription>
                    ROI metrics, cost savings, and business impact
                  </CardDescription>
                </CardHeader>
              </Card>
            </Link>
            <Link href="/strategic/use-cases">
              <Card className="hover:border-primary/50 transition-all cursor-pointer group">
                <CardHeader>
                  <CardTitle className="group-hover:text-purple transition-colors">
                    Use Cases →
                  </CardTitle>
                  <CardDescription>
                    Real-world scenarios and ROI calculations
                  </CardDescription>
                </CardHeader>
              </Card>
            </Link>
            <Link href="/strategic/positioning">
              <Card className="hover:border-primary/50 transition-all cursor-pointer group">
                <CardHeader>
                  <CardTitle className="group-hover:text-blue transition-colors">
                    Positioning →
                  </CardTitle>
                  <CardDescription>
                    Sales and marketing enablement content
                  </CardDescription>
                </CardHeader>
              </Card>
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
