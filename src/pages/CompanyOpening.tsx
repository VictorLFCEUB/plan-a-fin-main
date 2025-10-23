import Layout from "@/components/Layout";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import ExportButton from "@/components/ExportButton";
import FilterPanel from "@/components/FilterPanel";
import { CompanyOpening as CompanyOpeningType } from "@/types/entities";
import { Building, Calendar, FileCheck } from "lucide-react";

const mockOpenings: CompanyOpeningType[] = [
  {
    id: "co1",
    companyName: "TechStart Inc",
    clientName: "Sarah Johnson",
    industry: "Technology",
    status: "registration",
    startDate: "2024-01-05",
    targetDate: "2024-03-15",
    documents: [
      { id: "d1", name: "Business Plan", status: "approved" },
      { id: "d2", name: "Articles of Incorporation", status: "submitted" },
      { id: "d3", name: "EIN Application", status: "pending" },
    ],
  },
  {
    id: "co2",
    companyName: "GlobalBiz Ltd",
    clientName: "Michael Chen",
    industry: "Consulting",
    status: "documentation",
    startDate: "2024-01-20",
    targetDate: "2024-04-01",
    documents: [
      { id: "d4", name: "Business Plan", status: "approved" },
      { id: "d5", name: "Articles of Incorporation", status: "pending" },
      { id: "d6", name: "Operating Agreement", status: "pending" },
    ],
  },
];

const statusSteps = ["consultation", "documentation", "registration", "completed"];

export default function CompanyOpening() {
  const statusColors = {
    consultation: "bg-muted text-muted-foreground",
    documentation: "bg-warning/10 text-warning",
    registration: "bg-primary/10 text-primary",
    completed: "bg-success/10 text-success",
  };

  const docStatusColors = {
    pending: "bg-muted text-muted-foreground",
    submitted: "bg-warning/10 text-warning",
    approved: "bg-success/10 text-success",
  };

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Company Opening</h1>
            <p className="text-muted-foreground mt-1">
              Manage new business formation projects
            </p>
          </div>
          <div className="flex gap-2">
            <FilterPanel />
            <ExportButton data={mockOpenings} filename="company-opening" />
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="p-6">
            <p className="text-sm text-muted-foreground mb-2">Active Projects</p>
            <p className="text-3xl font-bold text-foreground">{mockOpenings.length}</p>
          </Card>
          <Card className="p-6">
            <p className="text-sm text-muted-foreground mb-2">In Registration</p>
            <p className="text-3xl font-bold text-primary">
              {mockOpenings.filter((o) => o.status === "registration").length}
            </p>
          </Card>
          <Card className="p-6">
            <p className="text-sm text-muted-foreground mb-2">Avg. Timeline</p>
            <p className="text-3xl font-bold text-foreground">8-10 weeks</p>
          </Card>
        </div>

        {/* Opening Projects */}
        <div className="space-y-6">
          {mockOpenings.map((opening) => {
            const currentStep = statusSteps.indexOf(opening.status);
            const progress = ((currentStep + 1) / statusSteps.length) * 100;

            return (
              <Card key={opening.id} className="p-6">
                <div className="flex items-start justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div className="p-3 rounded-lg bg-primary/10 text-primary">
                      <Building className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-foreground">
                        {opening.companyName}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {opening.clientName} • {opening.industry}
                      </p>
                    </div>
                  </div>
                  <Badge className={statusColors[opening.status]}>
                    {opening.status}
                  </Badge>
                </div>

                <div className="mb-6">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-foreground">
                      Progress
                    </span>
                    <span className="text-sm font-semibold text-primary">
                      {progress.toFixed(0)}%
                    </span>
                  </div>
                  <Progress value={progress} className="h-2" />
                  <div className="flex items-center gap-1 mt-2 text-sm text-muted-foreground">
                    <Calendar className="h-4 w-4" />
                    <span>
                      Started {new Date(opening.startDate).toLocaleDateString()} • Target{" "}
                      {new Date(opening.targetDate).toLocaleDateString()}
                    </span>
                  </div>
                </div>

                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <FileCheck className="h-5 w-5 text-muted-foreground" />
                    <h4 className="font-semibold text-foreground">Documents</h4>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {opening.documents.map((doc) => (
                      <div
                        key={doc.id}
                        className="flex items-center justify-between p-3 rounded-lg bg-muted/30"
                      >
                        <span className="text-sm text-foreground">{doc.name}</span>
                        <Badge
                          variant="outline"
                          className={docStatusColors[doc.status]}
                        >
                          {doc.status}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </Layout>
  );
}
