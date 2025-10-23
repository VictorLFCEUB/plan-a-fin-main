import Layout from "@/components/Layout";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import ExportButton from "@/components/ExportButton";
import FilterPanel from "@/components/FilterPanel";
import { StrategicPlan, Goal } from "@/types/entities";
import { Target, TrendingUp } from "lucide-react";

const mockPlans: StrategicPlan[] = [
  {
    id: "p1",
    title: "2024 Growth Strategy",
    description: "Expand client base and increase revenue by 30%",
    year: 2024,
    status: "active",
    goals: [
      {
        id: "g1",
        title: "Annual Revenue",
        target: 500000,
        current: 390000,
        unit: "$",
        deadline: "2024-12-31",
      },
      {
        id: "g2",
        title: "New Clients",
        target: 20,
        current: 15,
        unit: "clients",
        deadline: "2024-12-31",
      },
      {
        id: "g3",
        title: "Client Retention",
        target: 95,
        current: 92,
        unit: "%",
        deadline: "2024-12-31",
      },
    ],
  },
];

export default function StrategicPlanning() {
  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Strategic Planning</h1>
            <p className="text-muted-foreground mt-1">
              Set and track long-term business goals
            </p>
          </div>
          <div className="flex gap-2">
            <FilterPanel />
            <ExportButton data={mockPlans} filename="strategic-plans" />
          </div>
        </div>

        {/* Plans */}
        {mockPlans.map((plan) => (
          <Card key={plan.id} className="p-6">
            <div className="flex items-start justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-lg bg-primary/10 text-primary">
                  <Target className="h-6 w-6" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-foreground">{plan.title}</h2>
                  <p className="text-muted-foreground">{plan.description}</p>
                </div>
              </div>
              <Badge className="bg-success/10 text-success">{plan.status}</Badge>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {plan.goals.map((goal) => {
                const progress = (goal.current / goal.target) * 100;
                const isOnTrack = progress >= 70;

                return (
                  <Card key={goal.id} className="p-6 bg-muted/30">
                    <div className="flex items-start justify-between mb-4">
                      <h3 className="font-semibold text-foreground">{goal.title}</h3>
                      <TrendingUp
                        className={`h-5 w-5 ${
                          isOnTrack ? "text-success" : "text-warning"
                        }`}
                      />
                    </div>

                    <div className="space-y-2 mb-4">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Current</span>
                        <span className="font-semibold text-foreground">
                          {goal.unit === "$"
                            ? `$${goal.current.toLocaleString()}`
                            : `${goal.current} ${goal.unit}`}
                        </span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Target</span>
                        <span className="font-semibold text-foreground">
                          {goal.unit === "$"
                            ? `$${goal.target.toLocaleString()}`
                            : `${goal.target} ${goal.unit}`}
                        </span>
                      </div>
                    </div>

                    <Progress
                      value={progress}
                      className={`h-2 ${isOnTrack ? "" : "bg-warning/20"}`}
                    />
                    <p className="text-xs text-muted-foreground mt-2">
                      {progress.toFixed(1)}% complete • Due{" "}
                      {new Date(goal.deadline).toLocaleDateString()}
                    </p>
                  </Card>
                );
              })}
            </div>
          </Card>
        ))}
      </div>
    </Layout>
  );
}
