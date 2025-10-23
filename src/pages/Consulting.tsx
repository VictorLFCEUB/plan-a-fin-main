import Layout from "@/components/Layout";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import ExportButton from "@/components/ExportButton";
import FilterPanel from "@/components/FilterPanel";
import { FinancialConsulting } from "@/types/entities";
import { Briefcase, Clock, DollarSign } from "lucide-react";

const mockConsulting: FinancialConsulting[] = [
  {
    id: "fc1",
    clientId: "c1",
    serviceType: "Financial Strategy Consultation",
    startDate: "2024-01-10",
    endDate: "2024-03-10",
    status: "active",
    revenue: 15000,
    hours: 45,
  },
  {
    id: "fc2",
    clientId: "c2",
    serviceType: "Tax Optimization Planning",
    startDate: "2023-11-15",
    endDate: "2024-01-15",
    status: "completed",
    revenue: 8500,
    hours: 28,
  },
  {
    id: "fc3",
    clientId: "c3",
    serviceType: "Business Restructuring Advice",
    startDate: "2024-02-01",
    endDate: "2024-04-30",
    status: "active",
    revenue: 22000,
    hours: 60,
  },
];

export default function Consulting() {
  const activeProjects = mockConsulting.filter((c) => c.status === "active").length;
  const totalRevenue = mockConsulting.reduce((sum, c) => sum + c.revenue, 0);
  const totalHours = mockConsulting.reduce((sum, c) => sum + c.hours, 0);

  const statusColors = {
    active: "bg-success/10 text-success",
    completed: "bg-primary/10 text-primary",
    cancelled: "bg-destructive/10 text-destructive",
  };

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Financial Consulting</h1>
            <p className="text-muted-foreground mt-1">
              Track consulting projects and client engagements
            </p>
          </div>
          <div className="flex gap-2">
            <FilterPanel />
            <ExportButton data={mockConsulting} filename="consulting-data" />
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="p-6">
            <p className="text-sm text-muted-foreground mb-2">Active Projects</p>
            <p className="text-3xl font-bold text-success">{activeProjects}</p>
          </Card>
          <Card className="p-6">
            <p className="text-sm text-muted-foreground mb-2">Total Revenue</p>
            <p className="text-3xl font-bold text-primary">
              ${totalRevenue.toLocaleString()}
            </p>
          </Card>
          <Card className="p-6">
            <p className="text-sm text-muted-foreground mb-2">Total Hours</p>
            <p className="text-3xl font-bold text-foreground">{totalHours}</p>
          </Card>
        </div>

        {/* Consulting Projects */}
        <div className="grid grid-cols-1 gap-6">
          {mockConsulting.map((project) => {
            const hourlyRate = project.revenue / project.hours;

            return (
              <Card key={project.id} className="p-6 hover:shadow-lg transition-all duration-300">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="p-3 rounded-lg bg-secondary/10 text-secondary">
                      <Briefcase className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-foreground">
                        {project.serviceType}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        Client ID: {project.clientId}
                      </p>
                    </div>
                  </div>
                  <Badge className={statusColors[project.status]}>{project.status}</Badge>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-6">
                  <div className="flex flex-col gap-1">
                    <span className="text-sm text-muted-foreground">Start Date</span>
                    <span className="font-semibold text-foreground">
                      {new Date(project.startDate).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="text-sm text-muted-foreground">End Date</span>
                    <span className="font-semibold text-foreground">
                      {new Date(project.endDate).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm text-muted-foreground">Hours</span>
                    </div>
                    <span className="font-semibold text-foreground">{project.hours}</span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center gap-1">
                      <DollarSign className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm text-muted-foreground">Revenue</span>
                    </div>
                    <span className="font-semibold text-success">
                      ${project.revenue.toLocaleString()}
                    </span>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-border">
                  <p className="text-sm text-muted-foreground">
                    Hourly Rate:{" "}
                    <span className="font-semibold text-foreground">
                      ${hourlyRate.toFixed(0)}/hour
                    </span>
                  </p>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </Layout>
  );
}
