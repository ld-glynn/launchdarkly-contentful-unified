import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { TrendingUp, DollarSign, Clock, Users } from 'lucide-react';

export default function BusinessValuePage() {
  return (
    <div className="container max-w-6xl py-10 px-6">
      <div className="space-y-2 mb-8 animate-fade-in">
        <Badge variant="blue">Strategic Value</Badge>
        <h1 className="text-4xl font-bold tracking-tight bg-gradient-to-r from-blue via-purple to-cyan bg-clip-text text-transparent">
          Business Value & ROI
        </h1>
        <p className="text-xl text-muted-foreground">
          Quantifiable business benefits and cost savings
        </p>
      </div>

      <div className="space-y-8">
        {/* ROI Summary */}
        <Card className="bg-card border-border border-l-4 border-l-green">
          <CardHeader>
            <CardTitle className="text-2xl flex items-center gap-2">
              <DollarSign className="h-6 w-6 text-green" />
              Time & Resource Efficiency
            </CardTitle>
            <CardDescription>
              Modeled annual impact for one content-heavy team running ~20 experiments
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid md:grid-cols-3 gap-6">
              <div className="space-y-2">
                <div className="text-sm text-muted-foreground">Engineering Time Saved</div>
                <div className="text-3xl font-bold text-green">~240 hrs</div>
                <div className="text-xs text-muted-foreground">per year (~20 hrs/month)</div>
              </div>
              <div className="space-y-2">
                <div className="text-sm text-muted-foreground">Equivalent Value</div>
                <div className="text-3xl font-bold text-blue">$30-35K</div>
                <div className="text-xs text-muted-foreground">at $125-150/hr loaded rate</div>
              </div>
              <div className="space-y-2">
                <div className="text-sm text-muted-foreground">Experiment Throughput</div>
                <div className="text-3xl font-bold text-purple">3-4x</div>
                <div className="text-xs text-muted-foreground">more tests per quarter</div>
              </div>
            </div>
            <p className="text-xs text-muted-foreground italic border-t border-border pt-3">
              * Actual savings vary based on content volume, release process maturity, and internal handoff efficiency.
            </p>
          </CardContent>
        </Card>

        {/* Time Savings */}
        <section>
          <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
            <Clock className="h-6 w-6 text-cyan" />
            Developer Time Savings
          </h2>
          <div className="space-y-4">
            <Card>
              <CardContent className="pt-6">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="text-left py-3 px-4 font-semibold">Task</th>
                        <th className="text-right py-3 px-4 font-semibold">Before</th>
                        <th className="text-right py-3 px-4 font-semibold">After</th>
                        <th className="text-right py-3 px-4 font-semibold">Time Saved</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-b border-border/50">
                        <td className="py-3 px-4">Create new variation</td>
                        <td className="text-right py-3 px-4">2-4 hours dev</td>
                        <td className="text-right py-3 px-4">15-30 min editor</td>
                        <td className="text-right py-3 px-4 text-green">~85%</td>
                      </tr>
                      <tr className="border-b border-border/50">
                        <td className="py-3 px-4">Change content mapping</td>
                        <td className="text-right py-3 px-4">1-2 hours dev</td>
                        <td className="text-right py-3 px-4">5-10 min in CMS</td>
                        <td className="text-right py-3 px-4 text-green">~90%</td>
                      </tr>
                      <tr className="border-b border-border/50">
                        <td className="py-3 px-4">Debug sync/flag mapping</td>
                        <td className="text-right py-3 px-4">30-60 min dev</td>
                        <td className="text-right py-3 px-4">Auto-synced</td>
                        <td className="text-right py-3 px-4 text-green">Eliminated</td>
                      </tr>
                      <tr>
                        <td className="py-3 px-4">Launch new experiment</td>
                        <td className="text-right py-3 px-4">4-8 hours total</td>
                        <td className="text-right py-3 px-4">1-2 hours total</td>
                        <td className="text-right py-3 px-4 text-green">~75%</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Business Impact */}
        <section>
          <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
            <TrendingUp className="h-6 w-6 text-blue" />
            Business Impact
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="border-l-4 border-l-cyan">
              <CardHeader>
                <CardTitle>Marketing Velocity</CardTitle>
                <CardDescription>70-90% faster iteration on experiments</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-start gap-2">
                    <span className="text-cyan">✓</span>
                    <span>Content editors create A/B tests directly in Contentful</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-cyan">✓</span>
                    <span>Launch experiments in hours instead of days</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-cyan">✓</span>
                    <span>Run 3-4x more experiments per quarter</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-l-4 border-l-purple">
              <CardHeader>
                <CardTitle>Engineering Efficiency</CardTitle>
                <CardDescription>20-30% reduction in content overhead</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-start gap-2">
                    <span className="text-purple">✓</span>
                    <span>One-time setup; repeatable use afterward</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-purple">✓</span>
                    <span>Fewer cross-team handoffs and PRs</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-purple">✓</span>
                    <span>Focus engineering on roadmap features</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Key Metrics */}
        <Alert className="border-cyan/50 bg-cyan/10">
          <TrendingUp className="h-4 w-4 text-cyan" />
          <AlertTitle>Typical Results Summary</AlertTitle>
          <AlertDescription>
            <div className="grid md:grid-cols-4 gap-4 mt-2">
              <div>
                <div className="text-2xl font-bold text-cyan">70-90%</div>
                <div className="text-sm text-muted-foreground">Faster iteration</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-blue">20-30%</div>
                <div className="text-sm text-muted-foreground">Less eng overhead</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-green">~$30K</div>
                <div className="text-sm text-muted-foreground">Annual efficiency gains</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-purple">3-4x</div>
                <div className="text-sm text-muted-foreground">Experiments per quarter</div>
              </div>
            </div>
          </AlertDescription>
        </Alert>
      </div>
    </div>
  );
}
