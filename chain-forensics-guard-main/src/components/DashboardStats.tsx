import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  FileText, 
  Smartphone, 
  HardDrive, 
  Shield, 
  TrendingUp, 
  AlertTriangle,
  CheckCircle,
  Clock
} from "lucide-react";

interface StatCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  trend?: string;
  status?: "success" | "warning" | "critical" | "processing";
  description?: string;
}

const StatCard = ({ title, value, icon, trend, status, description }: StatCardProps) => (
  <Card className="matrix-bg">
    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
      <CardTitle className="text-sm font-medium text-muted-foreground">{title}</CardTitle>
      <div className="text-primary">{icon}</div>
    </CardHeader>
    <CardContent>
      <div className="text-2xl font-bold text-primary">{value}</div>
      <div className="flex items-center justify-between mt-2">
        {description && <p className="text-xs text-muted-foreground">{description}</p>}
        {status && (
          <Badge variant={status} className="text-xs">
            {status === "success" && <CheckCircle className="h-3 w-3 mr-1" />}
            {status === "warning" && <AlertTriangle className="h-3 w-3 mr-1" />}
            {status === "critical" && <AlertTriangle className="h-3 w-3 mr-1" />}
            {status === "processing" && <Clock className="h-3 w-3 mr-1" />}
            {status}
          </Badge>
        )}
      </div>
      {trend && (
        <div className="flex items-center text-xs text-secondary mt-1">
          <TrendingUp className="h-3 w-3 mr-1" />
          {trend}
        </div>
      )}
    </CardContent>
  </Card>
);

export const DashboardStats = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      <StatCard
        title="Active Cases"
        value={24}
        icon={<FileText className="h-4 w-4" />}
        trend="+2 this week"
        status="success"
        description="Ongoing investigations"
      />
      <StatCard
        title="Connected Devices"
        value={7}
        icon={<Smartphone className="h-4 w-4" />}
        trend="3 analyzing"
        status="processing"
        description="Mobile & Computer devices"
      />
      <StatCard
        title="Evidence Items"
        value="1,547"
        icon={<HardDrive className="h-4 w-4" />}
        trend="+89 today"
        status="success"
        description="Total digital evidence"
      />
      <StatCard
        title="Blockchain Integrity"
        value="100%"
        icon={<Shield className="h-4 w-4" />}
        trend="Chain verified"
        status="success"
        description="All evidence verified"
      />
    </div>
  );
};