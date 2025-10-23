import Layout from "@/components/Layout";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import ExportButton from "@/components/ExportButton";
import FilterPanel from "@/components/FilterPanel";
import { TaxPlan } from "@/types/entities";
import { Calendar, DollarSign, FileText } from "lucide-react";

const mockTaxPlans: TaxPlan[] = [
  {
    id: "t1",
    taxType: "Quarterly Estimated Tax",
    dueDate: "2024-04-15",
    estimatedAmount: 25000,
    status: "upcoming",
    notes: "Q1 2024 estimated tax payment",
  },
  {
    id: "t2",
    taxType: "Sales Tax",
    dueDate: "2024-02-20",
    estimatedAmount: 5400,
    status: "paid",
    notes: "January 2024 sales tax filing",
  },
  {
    id: "t3",
    taxType: "Payroll Tax",
    dueDate: "2024-02-15",
    estimatedAmount: 12000,
    status: "filed",
    notes: "Q4 2023 payroll tax",
  },
];

export default function TaxPlanning() {
  const upcomingTaxes = mockTaxPlans
    .filter((t) => t.status === "upcoming")
    .reduce((sum, t) => sum + t.estimatedAmount, 0);

  const statusColors = {
    upcoming: "bg-warning/10 text-warning",
    filed: "bg-primary/10 text-primary",
    paid: "bg-success/10 text-success",
    overdue: "bg-destructive/10 text-destructive",
  };

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Tax Planning</h1>
            <p className="text-muted-foreground mt-1">
              Manage tax obligations and deadlines
            </p>
          </div>
          <div className="flex gap-2">
            <FilterPanel />
            <ExportButton data={mockTaxPlans} filename="tax-planning" />
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="p-6">
            <p className="text-sm text-muted-foreground mb-2">Total Tax Items</p>
            <p className="text-3xl font-bold text-foreground">{mockTaxPlans.length}</p>
          </Card>
          <Card className="p-6">
            <p className="text-sm text-muted-foreground mb-2">Upcoming Payments</p>
            <p className="text-3xl font-bold text-warning">
              ${upcomingTaxes.toLocaleString()}
            </p>
          </Card>
          <Card className="p-6">
            <p className="text-sm text-muted-foreground mb-2">Next Deadline</p>
            <p className="text-3xl font-bold text-destructive">
              {new Date(
                mockTaxPlans.find((t) => t.status === "upcoming")?.dueDate || ""
              ).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
            </p>
          </Card>
        </div>

        {/* Tax Timeline */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-foreground mb-6">Tax Calendar</h3>
          <div className="space-y-4">
            {mockTaxPlans
              .sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime())
              .map((tax) => (
                <div
                  key={tax.id}
                  className="flex items-start gap-4 p-4 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors"
                >
                  <div className="p-3 rounded-lg bg-card">
                    <FileText className="h-5 w-5 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4 mb-2">
                      <div>
                        <h4 className="font-semibold text-foreground">{tax.taxType}</h4>
                        <p className="text-sm text-muted-foreground mt-1">{tax.notes}</p>
                      </div>
                      <Badge className={statusColors[tax.status]}>{tax.status}</Badge>
                    </div>
                    <div className="flex flex-wrap gap-4 text-sm">
                      <div className="flex items-center gap-1 text-muted-foreground">
                        <Calendar className="h-4 w-4" />
                        <span>Due {new Date(tax.dueDate).toLocaleDateString()}</span>
                      </div>
                      <div className="flex items-center gap-1 text-muted-foreground">
                        <DollarSign className="h-4 w-4" />
                        <span>${tax.estimatedAmount.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </Card>
      </div>
    </Layout>
  );
}
