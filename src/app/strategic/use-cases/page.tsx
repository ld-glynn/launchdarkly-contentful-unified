import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { DollarSign, Clock, Users, TrendingUp } from 'lucide-react';

export default function UseCasesPage() {
  const useCases = [
    {
      title: "A/B Testing Landing Pages",
      scenario: "Marketing wants to test 4 headline variations for a product launch",
      before: {
        time: "4-8 hours developer time",
        cycle: "2-3 days (PR, review, QA, deploy)",
        cost: "$500-1,200 per experiment"
      },
      after: {
        time: "1-2 hours content editor time",
        cycle: "Same day (create in Contentful, connect to flag)",
        cost: "Minimal engineering support after initial setup"
      },
      roi: "~75% time reduction per experiment; 3-4x more experiments per quarter"
    },
    {
      title: "Seasonal Campaigns",
      scenario: "Launch holiday-themed hero content with gradual rollout",
      before: {
        time: "Plan weeks ahead; coordinate sprint capacity",
        cycle: "2-week sprint cycle for content changes",
        cost: "Missed opportunities if timing slips"
      },
      after: {
        time: "Prepare content anytime; launch on schedule",
        cycle: "Content editor controls timing and rollout",
        cost: "Adjust messaging real-time based on performance"
      },
      roi: "Launch on exact target dates; reduce planning overhead by 60-70%"
    },
    {
      title: "Personalization at Scale",
      scenario: "Serve different content to 5+ user segments (enterprise, SMB, free tier, etc.)",
      before: {
        time: "Write conditional logic for each segment",
        cycle: "Requires code changes for new segments",
        cost: "4-6 hours dev time per new segment"
      },
      after: {
        time: "Define segments in LaunchDarkly once",
        cycle: "Map content per segment in Contentful",
        cost: "Add segments without code changes"
      },
      roi: "Add new segments in 30 min vs 4-6 hours; scale to dozens of segments"
    }
  ];

  return (
    <div className="container max-w-6xl py-10 px-6">
      <div className="space-y-2 mb-8 animate-fade-in">
        <Badge variant="blue">Strategic Value</Badge>
        <h1 className="text-4xl font-bold tracking-tight bg-gradient-to-r from-blue via-purple to-cyan bg-clip-text text-transparent">
          Use Cases & ROI
        </h1>
        <p className="text-xl text-muted-foreground">
          Real-world scenarios demonstrating business value
        </p>
      </div>

      <div className="space-y-8">
        {useCases.map((useCase, index) => (
          <Card key={index} className="hover:border-primary/50 transition-all">
            <CardHeader>
              <CardTitle className="text-2xl">{useCase.title}</CardTitle>
              <CardDescription>{useCase.scenario}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-6 mb-4">
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-sm font-semibold text-destructive">
                    <Clock className="h-4 w-4" />
                    Before
                  </div>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-start gap-2">
                      <span className="text-muted-foreground">Time:</span>
                      <span>{useCase.before.time}</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="text-muted-foreground">Cycle:</span>
                      <span>{useCase.before.cycle}</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="text-muted-foreground">Cost:</span>
                      <span>{useCase.before.cost}</span>
                    </div>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-sm font-semibold text-green">
                    <TrendingUp className="h-4 w-4" />
                    After
                  </div>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-start gap-2">
                      <span className="text-muted-foreground">Time:</span>
                      <span>{useCase.after.time}</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="text-muted-foreground">Cycle:</span>
                      <span>{useCase.after.cycle}</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="text-muted-foreground">Cost:</span>
                      <span>{useCase.after.cost}</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="pt-4 border-t border-border">
                <div className="flex items-center gap-2">
                  <DollarSign className="h-5 w-5 text-green" />
                  <strong className="text-green">ROI:</strong>
                  <span className="text-muted-foreground">{useCase.roi}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
