import { Shield, Search, Database, Activity, AlertTriangle, Settings } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export const ForensicsNavbar = () => {
  return (
    <nav className="border-b border-primary/20 bg-card/80 backdrop-blur-sm sticky top-0 z-50">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Shield className="h-8 w-8 text-primary cyber-glow" />
              <div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-primary to-primary-glow bg-clip-text text-transparent">
                  ForensicsOS
                </h1>
                <p className="text-xs text-muted-foreground">Advanced Digital Investigation</p>
              </div>
            </div>
            <Badge variant="verified" className="ml-4">
              🔗 Blockchain Active
            </Badge>
          </div>

          <div className="flex items-center space-x-2">
            <Button variant="forensic" size="sm">
              <Search className="h-4 w-4" />
              Evidence Search
            </Button>
            <Button variant="ghost" size="sm">
              <Database className="h-4 w-4" />
              Database
            </Button>
            <Button variant="ghost" size="sm">
              <Activity className="h-4 w-4" />
              System Health
            </Button>
            <Button variant="ghost" size="sm">
              <AlertTriangle className="h-4 w-4" />
              Alerts
            </Button>
            <Button variant="ghost" size="sm">
              <Settings className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
};