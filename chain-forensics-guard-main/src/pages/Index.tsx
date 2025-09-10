import { ForensicsNavbar } from "@/components/ForensicsNavbar";
import { DashboardStats } from "@/components/DashboardStats";
import { CaseManagement } from "@/components/CaseManagement";
import { BlockchainStatus } from "@/components/BlockchainStatus";
import { EvidenceManager } from "@/components/EvidenceManager";
import { SystemHealthMonitor } from "@/components/SystemHealthMonitor";

const Index = () => {
  return (
    <div className="min-h-screen bg-background matrix-bg">
      <ForensicsNavbar />
      
      <main className="container mx-auto px-6 py-8 space-y-8">
        {/* Dashboard Statistics */}
        <DashboardStats />
        
        {/* Case Management */}
        <CaseManagement />
        
        {/* Evidence and Blockchain Status */}
        <div className="space-y-8">
          <EvidenceManager />
          <BlockchainStatus />
          <SystemHealthMonitor />
        </div>
      </main>
    </div>
  );
};

export default Index;
