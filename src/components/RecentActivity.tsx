import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, TrendingDown, User, FileText } from "lucide-react";

const activities = [
  {
    id: 1,
    type: "revenue",
    title: "Payment received from Acme Corp",
    amount: "+$12,500",
    time: "2 hours ago",
    icon: TrendingUp,
    iconColor: "text-success",
  },
  {
    id: 2,
    type: "expense",
    title: "Office rent payment",
    amount: "-$4,200",
    time: "5 hours ago",
    icon: TrendingDown,
    iconColor: "text-destructive",
  },
  {
    id: 3,
    type: "client",
    title: "New client onboarded",
    amount: "TechStart Inc.",
    time: "1 day ago",
    icon: User,
    iconColor: "text-primary",
  },
  {
    id: 4,
    type: "document",
    title: "Tax filing completed",
    amount: "Q2 2024",
    time: "2 days ago",
    icon: FileText,
    iconColor: "text-secondary",
  },
];

export default function RecentActivity() {
  return (
    <Card className="p-6 animate-fade-in">
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-foreground">Recent Activity</h3>
        <p className="text-sm text-muted-foreground">Latest transactions and updates</p>
      </div>
      <div className="space-y-4">
        {activities.map((activity) => (
          <div
            key={activity.id}
            className="flex items-start gap-4 p-4 rounded-lg bg-muted/50 hover:bg-muted transition-colors duration-200"
          >
            <div className={`p-2 rounded-lg bg-card ${activity.iconColor}`}>
              <activity.icon className="h-5 w-5" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-medium text-foreground truncate">{activity.title}</p>
              <p className="text-sm text-muted-foreground">{activity.time}</p>
            </div>
            <Badge variant="outline" className="font-semibold">
              {activity.amount}
            </Badge>
          </div>
        ))}
      </div>
    </Card>
  );
}
