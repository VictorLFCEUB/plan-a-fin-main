import Layout from "@/components/Layout";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import ExportButton from "@/components/ExportButton";
import FilterPanel from "@/components/FilterPanel";
import ExpenseBreakdown from "@/components/ExpenseBreakdown";
import { Expense } from "@/types/entities";

const mockExpenses: Expense[] = [
  {
    id: "1",
    description: "Employee Salaries - January",
    amount: 45000,
    date: "2024-01-31",
    category: "salary",
    status: "paid",
    vendor: "Payroll System",
  },
  {
    id: "2",
    description: "Office Rent - Q1",
    amount: 12000,
    date: "2024-01-01",
    category: "rent",
    status: "paid",
    vendor: "Property Management Co.",
  },
  {
    id: "3",
    description: "Software Licenses",
    amount: 8000,
    date: "2024-01-15",
    category: "software",
    status: "paid",
    vendor: "Various Vendors",
  },
  {
    id: "4",
    description: "Marketing Campaign",
    amount: 15000,
    date: "2024-01-20",
    category: "marketing",
    status: "pending",
    vendor: "Marketing Agency",
  },
];

export default function Expenses() {
  const totalExpenses = mockExpenses.reduce((sum, e) => sum + e.amount, 0);
  const paidExpenses = mockExpenses
    .filter((e) => e.status === "paid")
    .reduce((sum, e) => sum + e.amount, 0);

  const statusColors = {
    paid: "bg-success/10 text-success",
    pending: "bg-warning/10 text-warning",
  };

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Expenses</h1>
            <p className="text-muted-foreground mt-1">
              Monitor and manage business expenses
            </p>
          </div>
          <div className="flex gap-2">
            <FilterPanel />
            <ExportButton data={mockExpenses} filename="expenses-data" />
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="p-6">
            <p className="text-sm text-muted-foreground mb-2">Total Expenses</p>
            <p className="text-3xl font-bold text-foreground">
              ${totalExpenses.toLocaleString()}
            </p>
          </Card>
          <Card className="p-6">
            <p className="text-sm text-muted-foreground mb-2">Paid</p>
            <p className="text-3xl font-bold text-success">
              ${paidExpenses.toLocaleString()}
            </p>
          </Card>
          <Card className="p-6">
            <p className="text-sm text-muted-foreground mb-2">Pending</p>
            <p className="text-3xl font-bold text-warning">
              ${(totalExpenses - paidExpenses).toLocaleString()}
            </p>
          </Card>
        </div>

        {/* Expense Breakdown Chart */}
        <ExpenseBreakdown />

        {/* Expense List */}
        <Card className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-muted/50 border-b border-border">
                <tr>
                  <th className="text-left p-4 font-semibold text-foreground">Description</th>
                  <th className="text-left p-4 font-semibold text-foreground">Category</th>
                  <th className="text-left p-4 font-semibold text-foreground">Vendor</th>
                  <th className="text-left p-4 font-semibold text-foreground">Date</th>
                  <th className="text-right p-4 font-semibold text-foreground">Amount</th>
                  <th className="text-center p-4 font-semibold text-foreground">Status</th>
                </tr>
              </thead>
              <tbody>
                {mockExpenses.map((expense) => (
                  <tr
                    key={expense.id}
                    className="border-b border-border hover:bg-muted/30 transition-colors"
                  >
                    <td className="p-4 text-foreground">{expense.description}</td>
                    <td className="p-4">
                      <Badge variant="outline" className="capitalize">
                        {expense.category}
                      </Badge>
                    </td>
                    <td className="p-4 text-muted-foreground">{expense.vendor}</td>
                    <td className="p-4 text-muted-foreground">
                      {new Date(expense.date).toLocaleDateString()}
                    </td>
                    <td className="p-4 text-right font-semibold text-foreground">
                      ${expense.amount.toLocaleString()}
                    </td>
                    <td className="p-4 text-center">
                      <Badge className={statusColors[expense.status]}>
                        {expense.status}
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
