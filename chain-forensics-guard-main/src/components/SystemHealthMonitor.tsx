import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { 
  Activity, 
  Server, 
  Database, 
  Shield, 
  Cpu,
  HardDrive,
  Wifi,
  CheckCircle,
  AlertTriangle,
  Zap,
  RefreshCw,
  Settings,
  Play,
  Pause,
  Square
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface SystemMetric {
  name: string;
  value: number;
  unit: string;
  status: "healthy" | "warning" | "critical";
  icon: React.ReactNode;
}

interface ModuleStatus {
  id: string;
  name: string;
  status: "active" | "inactive" | "error";
  lastRun: string;
  successRate: number;
}

const initialSystemMetrics: SystemMetric[] = [
  {
    name: "CPU Usage",
    value: 23,
    unit: "%",
    status: "healthy",
    icon: <Cpu className="h-4 w-4" />
  },
  {
    name: "Memory Usage", 
    value: 67,
    unit: "%",
    status: "warning",
    icon: <Server className="h-4 w-4" />
  },
  {
    name: "Storage Used",
    value: 45,
    unit: "%", 
    status: "healthy",
    icon: <HardDrive className="h-4 w-4" />
  },
  {
    name: "Network Latency",
    value: 12,
    unit: "ms",
    status: "healthy",
    icon: <Wifi className="h-4 w-4" />
  }
];

const initialAnalysisModules: ModuleStatus[] = [
  {
    id: "image-analysis",
    name: "Image Analysis Engine",
    status: "active",
    lastRun: "2 min ago",
    successRate: 98.5
  },
  {
    id: "message-extraction",
    name: "Message Extraction",
    status: "active", 
    lastRun: "5 min ago",
    successRate: 99.2
  },
  {
    id: "gdpr-compliance",
    name: "GDPR Compliance Checker",
    status: "active",
    lastRun: "1 min ago",
    successRate: 100.0
  },
  {
    id: "blockchain-logger",
    name: "Blockchain Logger",
    status: "active",
    lastRun: "30 sec ago",
    successRate: 100.0
  },
  {
    id: "file-recovery",
    name: "File Recovery Module",
    status: "error",
    lastRun: "1 hour ago",
    successRate: 94.7
  }
];

const getStatusColor = (status: string) => {
  switch (status) {
    case "healthy":
    case "active": return "success";
    case "warning": return "warning";
    case "critical":
    case "error": return "critical";
    case "inactive": return "secondary";
    default: return "outline";
  }
};

const ModuleDetailsModal = ({ module, isOpen, onClose, onToggle, onRestart }: {
  module: ModuleStatus | null,
  isOpen: boolean,
  onClose: () => void,
  onToggle: (id: string) => void,
  onRestart: (id: string) => void
}) => {
  if (!module) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="text-primary flex items-center">
            <Database className="h-5 w-5 mr-2" />
            {module.name} - Module Details
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-muted-foreground">Module Status</label>
              <Badge variant={getStatusColor(module.status)} className="mt-1">
                {module.status === "active" && <CheckCircle className="h-3 w-3 mr-1" />}
                {module.status === "error" && <AlertTriangle className="h-3 w-3 mr-1" />}
                {module.status === "inactive" && <RefreshCw className="h-3 w-3 mr-1" />}
                {module.status.toUpperCase()}
              </Badge>
            </div>
            <div>
              <label className="text-sm font-medium text-muted-foreground">Success Rate</label>
              <p className="text-lg font-bold text-primary">{module.successRate}%</p>
            </div>
            <div>
              <label className="text-sm font-medium text-muted-foreground">Last Run</label>
              <p className="text-sm font-medium">{module.lastRun}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-muted-foreground">Module Type</label>
              <p className="text-sm font-medium">Analysis Engine</p>
            </div>
          </div>
          
          <div className="border-t pt-4">
            <h4 className="font-semibold mb-4">Performance Metrics</h4>
            <div className="grid grid-cols-3 gap-4 text-center">
              <div className="bg-card p-3 rounded">
                <div className="text-2xl font-bold text-primary">1,247</div>
                <div className="text-xs text-muted-foreground">Items Processed</div>
              </div>
              <div className="bg-card p-3 rounded">
                <div className="text-2xl font-bold text-secondary">8.3s</div>
                <div className="text-xs text-muted-foreground">Avg Processing Time</div>
              </div>
              <div className="bg-card p-3 rounded">
                <div className="text-2xl font-bold text-warning">12</div>
                <div className="text-xs text-muted-foreground">Errors Today</div>
              </div>
            </div>
          </div>

          <div className="border-t pt-4">
            <h4 className="font-semibold mb-4">Module Configuration</h4>
            <div className="bg-card p-4 rounded">
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Auto-restart on error:</span>
                  <Badge variant="success">Enabled</Badge>
                </div>
                <div className="flex justify-between">
                  <span>Queue size limit:</span>
                  <span className="font-mono">1000</span>
                </div>
                <div className="flex justify-between">
                  <span>Timeout duration:</span>
                  <span className="font-mono">30s</span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex space-x-2">
            <Button 
              variant={module.status === "active" ? "critical" : "success"} 
              className="flex-1"
              onClick={() => onToggle(module.id)}
            >
              {module.status === "active" ? (
                <>
                  <Pause className="h-4 w-4 mr-2" />
                  Stop Module
                </>
              ) : (
                <>
                  <Play className="h-4 w-4 mr-2" />
                  Start Module
                </>
              )}
            </Button>
            <Button 
              variant="cyber"
              onClick={() => onRestart(module.id)}
            >
              <RefreshCw className="h-4 w-4 mr-2" />
              Restart
            </Button>
            <Button variant="forensic">
              <Settings className="h-4 w-4 mr-2" />
              Configure
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

const MetricCard = ({ 
  metric, 
  onClick 
}: { 
  metric: SystemMetric,
  onClick: () => void
}) => (
  <div 
    className="border border-primary/20 rounded-lg p-4 bg-card/50 hover:bg-card/80 transition-all duration-300 cursor-pointer"
    onClick={onClick}
  >
    <div className="flex items-center justify-between mb-2">
      <div className="flex items-center space-x-2">
        <div className="text-primary">{metric.icon}</div>
        <span className="text-sm text-muted-foreground">{metric.name}</span>
      </div>
      <Badge variant={getStatusColor(metric.status)} className="text-xs">
        {metric.status}
      </Badge>
    </div>
    <div className="text-2xl font-bold text-primary">
      {metric.value}
      <span className="text-sm text-muted-foreground ml-1">{metric.unit}</span>
    </div>
  </div>
);

const ModuleCard = ({ 
  module, 
  onView, 
  onToggle 
}: { 
  module: ModuleStatus,
  onView: (module: ModuleStatus) => void,
  onToggle: (id: string) => void
}) => (
  <div 
    className="flex items-center justify-between p-3 border border-primary/20 rounded-lg bg-card/50 hover:bg-card/80 transition-all duration-300 cursor-pointer"
    onClick={() => onView(module)}
  >
    <div className="flex items-center space-x-3">
      <div className="text-primary">
        {module.status === "active" && <CheckCircle className="h-5 w-5" />}
        {module.status === "error" && <AlertTriangle className="h-5 w-5" />}
        {module.status === "inactive" && <RefreshCw className="h-5 w-5" />}
      </div>
      <div>
        <p className="font-medium text-sm">{module.name}</p>
        <p className="text-xs text-muted-foreground">Last run: {module.lastRun}</p>
      </div>
    </div>
    <div className="text-right">
      <Badge variant={getStatusColor(module.status)} className="text-xs mb-1">
        {module.status}
      </Badge>
      <p className="text-xs text-muted-foreground">{module.successRate}% success</p>
    </div>
  </div>
);

export const SystemHealthMonitor = () => {
  const [systemMetrics, setSystemMetrics] = useState<SystemMetric[]>(initialSystemMetrics);
  const [analysisModules, setAnalysisModules] = useState<ModuleStatus[]>(initialAnalysisModules);
  const [selectedModule, setSelectedModule] = useState<ModuleStatus | null>(null);
  const [showModuleDetails, setShowModuleDetails] = useState(false);
  const { toast } = useToast();

  const handleMetricClick = (metric: SystemMetric) => {
    toast({
      title: `${metric.name} Details`,
      description: `Current value: ${metric.value}${metric.unit} - Status: ${metric.status}`,
    });
  };

  const handleViewModule = (module: ModuleStatus) => {
    setSelectedModule(module);
    setShowModuleDetails(true);
  };

  const handleToggleModule = (id: string) => {
    setAnalysisModules(prev => prev.map(module => 
      module.id === id 
        ? { 
            ...module, 
            status: module.status === "active" ? "inactive" : "active",
            lastRun: "Just now"
          } 
        : module
    ));
    
    const module = analysisModules.find(m => m.id === id);
    toast({
      title: "Module Status Changed",
      description: `${module?.name} has been ${module?.status === "active" ? "stopped" : "started"}`,
    });
  };

  const handleRestartModule = (id: string) => {
    setAnalysisModules(prev => prev.map(module => 
      module.id === id 
        ? { 
            ...module, 
            status: "active",
            lastRun: "Just now",
            successRate: Math.min(100, module.successRate + Math.random() * 2)
          } 
        : module
    ));
    
    const module = analysisModules.find(m => m.id === id);
    toast({
      title: "Module Restarted",
      description: `${module?.name} has been successfully restarted`,
    });
    setShowModuleDetails(false);
  };

  const handleRefreshMetrics = () => {
    setSystemMetrics(prev => prev.map(metric => ({
      ...metric,
      value: Math.max(0, Math.min(100, metric.value + (Math.random() - 0.5) * 10))
    })));
    
    toast({
      title: "Metrics Refreshed",
      description: "System performance metrics have been updated",
    });
  };

  const handleRunDiagnostics = () => {
    toast({
      title: "System Diagnostics Started",
      description: "Running comprehensive system health check...",
    });

    setTimeout(() => {
      toast({
        title: "Diagnostics Complete",
        description: "All systems are operating within normal parameters",
      });
    }, 3000);
  };

  const activeModules = analysisModules.filter(m => m.status === "active").length;
  const totalModules = analysisModules.length;

  return (
    <>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* System Metrics */}
        <Card className="matrix-bg">
          <CardHeader>
            <CardTitle className="flex items-center text-primary">
              <Activity className="h-5 w-5 mr-2 cyber-glow" />
              System Performance
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4 mb-4">
              {systemMetrics.map((metric) => (
                <MetricCard 
                  key={metric.name} 
                  metric={metric}
                  onClick={() => handleMetricClick(metric)}
                />
              ))}
            </div>
            
            <div className="flex items-center justify-between pt-4 border-t border-primary/20">
              <div className="flex items-center space-x-2">
                <Badge variant="success">
                  <CheckCircle className="h-3 w-3 mr-1" />
                  System Healthy
                </Badge>
                <Badge variant="verified">
                  <Shield className="h-3 w-3 mr-1" />
                  Secure
                </Badge>
              </div>
              <Button 
                variant="forensic" 
                size="sm"
                onClick={handleRefreshMetrics}
              >
                <RefreshCw className="h-4 w-4 mr-2" />
                Refresh
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Analysis Modules */}
        <Card className="matrix-bg">
          <CardHeader>
            <CardTitle className="flex items-center text-primary">
              <Database className="h-5 w-5 mr-2" />
              Analysis Modules
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {analysisModules.map((module) => (
                <ModuleCard 
                  key={module.id} 
                  module={module}
                  onView={handleViewModule}
                  onToggle={handleToggleModule}
                />
              ))}
            </div>
            
            <div className="flex items-center justify-between pt-4 border-t border-primary/20">
              <p className="text-sm text-muted-foreground">
                {activeModules}/{totalModules} modules running smoothly
              </p>
              <Button 
                variant="cyber" 
                size="sm"
                onClick={handleRunDiagnostics}
              >
                <Zap className="h-4 w-4 mr-2" />
                Run Diagnostics
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Module Details Modal */}
      <ModuleDetailsModal
        module={selectedModule}
        isOpen={showModuleDetails}
        onClose={() => setShowModuleDetails(false)}
        onToggle={handleToggleModule}
        onRestart={handleRestartModule}
      />
    </>
  );
};