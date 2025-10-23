import Layout from "@/components/Layout";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import ExportButton from "@/components/ExportButton";
import FilterPanel from "@/components/FilterPanel";
import { Client } from "@/types/entities";
import { Mail, Phone, Building } from "lucide-react";

const mockClients: Client[] = [
  {
    id: "c1",
    name: "John Smith",
    email: "john@acmecorp.com",
    phone: "+1 (555) 123-4567",
    company: "Acme Corp",
    status: "active",
    monthlyRevenue: 12500,
    startDate: "2023-06-15",
    services: ["Tax Planning", "Audit", "Consulting"],
  },
  {
    id: "c2",
    name: "Sarah Johnson",
    email: "sarah@techstart.io",
    phone: "+1 (555) 234-5678",
    company: "TechStart Inc",
    status: "active",
    monthlyRevenue: 8500,
    startDate: "2023-09-01",
    services: ["Tax Planning", "Consulting"],
  },
  {
    id: "c3",
    name: "Michael Chen",
    email: "m.chen@globalbiz.com",
    phone: "+1 (555) 345-6789",
    company: "GlobalBiz Ltd",
    status: "pending",
    monthlyRevenue: 0,
    startDate: "2024-01-20",
    services: ["Company Opening"],
  },
];

export default function Clients() {
  const activeClients = mockClients.filter((c) => c.status === "active").length;
  const totalRevenue = mockClients.reduce((sum, c) => sum + c.monthlyRevenue, 0);

  const statusColors = {
    active: "bg-success/10 text-success",
    inactive: "bg-muted text-muted-foreground",
    pending: "bg-warning/10 text-warning",
  };

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Clients</h1>
            <p className="text-muted-foreground mt-1">
              Manage client relationships and contracts
            </p>
          </div>
          <div className="flex gap-2">
            <FilterPanel />
            <ExportButton data={mockClients} filename="clients-data" />
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="p-6">
            <p className="text-sm text-muted-foreground mb-2">Total Clients</p>
            <p className="text-3xl font-bold text-foreground">{mockClients.length}</p>
          </Card>
          <Card className="p-6">
            <p className="text-sm text-muted-foreground mb-2">Active Clients</p>
            <p className="text-3xl font-bold text-success">{activeClients}</p>
          </Card>
          <Card className="p-6">
            <p className="text-sm text-muted-foreground mb-2">Monthly Revenue</p>
            <p className="text-3xl font-bold text-primary">
              ${totalRevenue.toLocaleString()}
            </p>
          </Card>
        </div>

        {/* Client Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {mockClients.map((client) => (
            <Card key={client.id} className="p-6 hover:shadow-lg transition-all duration-300">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <Avatar className="h-12 w-12">
                    <AvatarFallback className="bg-primary text-primary-foreground">
                      {client.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="font-semibold text-lg text-foreground">{client.name}</h3>
                    <p className="text-sm text-muted-foreground">{client.company}</p>
                  </div>
                </div>
                <Badge className={statusColors[client.status]}>{client.status}</Badge>
              </div>

              <div className="space-y-2 mb-4">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Mail className="h-4 w-4" />
                  <span>{client.email}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Phone className="h-4 w-4" />
                  <span>{client.phone}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Building className="h-4 w-4" />
                  <span>Since {new Date(client.startDate).toLocaleDateString()}</span>
                </div>
              </div>

              <div className="pt-4 border-t border-border">
                <p className="text-sm text-muted-foreground mb-2">Services</p>
                <div className="flex flex-wrap gap-2">
                  {client.services.map((service, idx) => (
                    <Badge key={idx} variant="outline">
                      {service}
                    </Badge>
                  ))}
                </div>
                {client.monthlyRevenue > 0 && (
                  <p className="text-lg font-semibold text-primary mt-4">
                    ${client.monthlyRevenue.toLocaleString()}/mo
                  </p>
                )}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </Layout>
  );
}
