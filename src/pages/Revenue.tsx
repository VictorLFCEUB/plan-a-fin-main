import Layout from "@/components/Layout";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import ExportButton from "@/components/ExportButton";
import FilterPanel from "@/components/FilterPanel";
import { Revenue as RevenueType } from "@/types/entities";

const mockRevenue: RevenueType[] = [
  {
    id: "1",
    source: "Acme Corp - Monthly Retainer",
    amount: 12500,
    date: "2024-01-15",
    category: "subscription",
    clientId: "c1",
    status: "paid",
  },
  {
    id: "2",
    source: "TechStart Inc - Tax Consultation",
    amount: 5000,
    date: "2024-01-18",
    category: "consulting",
    clientId: "c2",
    status: "paid",
  },
  {
    id: "3",
    source: "GlobalBiz - Audit Services",
    amount: 8500,
    date: "2024-01-20",
    category: "service",
    clientId: "c3",
    status: "pending",
  },
];

export default function Revenue() {
  const totalRevenue = mockRevenue.reduce((sum, r) => sum + r.amount, 0);
  const paidRevenue = mockRevenue
    .filter((r) => r.status === "paid")
    .reduce((sum, r) => sum + r.amount, 0);

  const statusColors = {
    paid: "bg-success/10 text-success",
    pending: "bg-warning/10 text-warning",
    overdue: "bg-destructive/10 text-destructive",
  };

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Revenue</h1>
            <p className="text-muted-foreground mt-1">
              Track all income sources and payment status
            </p>
          </div>
          <div className="flex gap-2">
            <FilterPanel />
            <ExportButton data={mockRevenue} filename="revenue-data" />
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="p-6">
            <p className="text-sm text-muted-foreground mb-2">Total Revenue</p>
            <p className="text-3xl font-bold text-foreground">
              ${totalRevenue.toLocaleString()}
            </p>
          </Card>
          <Card className="p-6">
            <p className="text-sm text-muted-foreground mb-2">Paid</p>
            <p className="text-3xl font-bold text-success">
              ${paidRevenue.toLocaleString()}
            </p>
          </Card>
          <Card className="p-6">
            <p className="text-sm text-muted-foreground mb-2">Pending</p>
            <p className="text-3xl font-bold text-warning">
              ${(totalRevenue - paidRevenue).toLocaleString()}
            </p>
          </Card>
        </div>

        {/* Revenue List */}
        <Card className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-muted/50 border-b border-border">
                <tr>
                  <th className="text-left p-4 font-semibold text-foreground">Source</th>
                  <th className="text-left p-4 font-semibold text-foreground">Category</th>
                  <th className="text-left p-4 font-semibold text-foreground">Date</th>
                  <th className="text-right p-4 font-semibold text-foreground">Amount</th>
                  <th className="text-center p-4 font-semibold text-foreground">Status</th>
                </tr>
              </thead>
              <tbody>
                {mockRevenue.map((revenue) => (
                  <tr
                    key={revenue.id}
                    className="border-b border-border hover:bg-muted/30 transition-colors"
                  >
                    <td className="p-4 text-foreground">{revenue.source}</td>
                    <td className="p-4">
                      <Badge variant="outline" className="capitalize">
                        {revenue.category}
                      </Badge>
                    </td>
                    <td className="p-4 text-muted-foreground">
                      {new Date(revenue.date).toLocaleDateString()}
                    </td>
                    <td className="p-4 text-right font-semibold text-foreground">
                      ${revenue.amount.toLocaleString()}
                    </td>
                    <td className="p-4 text-center">
                      <Badge className={statusColors[revenue.status]}>
                        {revenue.status}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </Layout>
  );
}
