import Layout from "@/components/Layout";
import KPICard from "@/components/KPICard";
import RevenueChart from "@/components/RevenueChart";
import ExpenseBreakdown from "@/components/ExpenseBreakdown";
import RecentActivity from "@/components/RecentActivity";
import ExportButton from "@/components/ExportButton";
import FilterPanel from "@/components/FilterPanel";
import { DollarSign, TrendingUp, Users, Target } from "lucide-react";

export default function Dashboard() {
  const kpiData = [
    {
      title: "Total Revenue",
      value: "$328,500",
      change: "+12.5% from last month",
      changeType: "positive" as const,
      icon: DollarSign,
      iconColor: "text-success",
    },
    {
      title: "Net Profit",
      value: "$114,200",
      change: "+8.2% from last month",
      changeType: "positive" as const,
      icon: TrendingUp,
      iconColor: "text-primary",
    },
    {
      title: "Active Clients",
      value: "42",
      change: "+3 new this month",
      changeType: "positive" as const,
      icon: Users,
      iconColor: "text-secondary",
    },
    {
      title: "Goals Progress",
      value: "78%",
      change: "On track",
      changeType: "neutral" as const,
      icon: Target,
      iconColor: "text-warning",
    },
  ];

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
            <p className="text-muted-foreground mt-1">
              Welcome back! Here's your business overview.
            </p>
          </div>
          <div className="flex gap-2">
            <FilterPanel />
            <ExportButton data={kpiData} filename="dashboard-data" />
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {kpiData.map((kpi, index) => (
            <KPICard
              key={index}
              title={kpi.title}
              value={kpi.value}
              change={kpi.change}
              changeType={kpi.changeType}
              icon={kpi.icon}
              iconColor={kpi.iconColor}
            />
          ))}
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <RevenueChart />
          <ExpenseBreakdown />
        </div>

        {/* Recent Activity */}
        <RecentActivity />
      </div>
    </Layout>
  );
}
