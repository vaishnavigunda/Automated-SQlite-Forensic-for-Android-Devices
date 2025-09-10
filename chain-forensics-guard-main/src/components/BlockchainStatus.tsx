import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { 
  Link, 
  Shield, 
  Activity, 
  Hash, 
  Clock,
  CheckCircle,
  Database,
  Zap,
  RefreshCw,
  Play,
  Pause
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface BlockInfo {
  index: number;
  hash: string;
  timestamp: string;
  transactions: number;
  verified: boolean;
}

const initialBlocks: BlockInfo[] = [
  {
    index: 147,
    hash: "0x7a8d9c2f1e3b4a5d",
    timestamp: "2024-09-09 14:23:15",
    transactions: 3,
    verified: true
  },
  {
    index: 146,
    hash: "0x4f2e8b1a9d6c3e7f",
    timestamp: "2024-09-09 13:45:22",
    transactions: 5,
    verified: true
  },
  {
    index: 145,
    hash: "0x9e1c4f7a2d8b3e6f",
    timestamp: "2024-09-09 12:30:18",
    transactions: 2,
    verified: true
  }
];

const BlockDetailsModal = ({ block, isOpen, onClose }: {
  block: BlockInfo | null,
  isOpen: boolean,
  onClose: () => void
}) => {
  if (!block) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="text-primary flex items-center">
            <Database className="h-5 w-5 mr-2" />
            Block #{block.index} Details
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-muted-foreground">Block Index</label>
              <p className="text-lg font-bold text-primary">#{block.index}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-muted-foreground">Verification Status</label>
              <Badge variant={block.verified ? "verified" : "warning"} className="mt-1">
                {block.verified ? <CheckCircle className="h-3 w-3 mr-1" /> : <Clock className="h-3 w-3 mr-1" />}
                {block.verified ? "Verified" : "Pending"}
              </Badge>
            </div>
            <div className="col-span-2">
              <label className="text-sm font-medium text-muted-foreground">Block Hash</label>
              <p className="text-sm font-mono bg-card p-2 rounded mt-1 break-all">{block.hash}</p>
            </div>
          </div>
          
          <div className="border-t pt-4">
            <h4 className="font-semibold mb-4">Transaction Details</h4>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm">Total Transactions</span>
                <Badge variant="default">{block.transactions}</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Timestamp</span>
                <span className="text-sm font-mono">{block.timestamp}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Mining Difficulty</span>
                <span className="text-sm font-bold text-primary">4</span>
              </div>
            </div>
          </div>

          <div className="border-t pt-4">
            <h4 className="font-semibold mb-4">Sample Transactions</h4>
            <div className="space-y-2">
              {Array.from({ length: block.transactions }, (_, i) => (
                <div key={i} className="bg-card p-3 rounded border border-primary/20">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono">TX#{i + 1}</span>
                    <Badge variant="success" className="text-xs">Evidence Added</Badge>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1 font-mono">
                    Hash: 0x{Math.random().toString(16).substring(2, 18)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

const BlockCard = ({ 
  block, 
  onViewDetails 
}: { 
  block: BlockInfo,
  onViewDetails: (block: BlockInfo) => void
}) => (
  <div 
    className="border border-primary/20 rounded-lg p-4 bg-card/50 hover:bg-card/80 transition-all duration-300 cursor-pointer"
    onClick={() => onViewDetails(block)}
  >
    <div className="flex items-center justify-between mb-3">
      <div className="flex items-center space-x-2">
        <Database className="h-4 w-4 text-primary" />
        <span className="font-bold text-primary">Block #{block.index}</span>
      </div>
      <Badge variant={block.verified ? "verified" : "warning"}>
        {block.verified ? <CheckCircle className="h-3 w-3 mr-1" /> : <Clock className="h-3 w-3 mr-1" />}
        {block.verified ? "Verified" : "Pending"}
      </Badge>
    </div>
    
    <div className="space-y-2 text-sm">
      <div className="flex items-center text-muted-foreground">
        <Hash className="h-3 w-3 mr-2" />
        <span className="font-mono truncate">{block.hash}</span>
      </div>
      <div className="flex items-center text-muted-foreground">
        <Clock className="h-3 w-3 mr-2" />
        {block.timestamp}
      </div>
      <div className="flex items-center text-primary">
        <Activity className="h-3 w-3 mr-2" />
        {block.transactions} transactions
      </div>
    </div>
  </div>
);

export const BlockchainStatus = () => {
  const [blocks, setBlocks] = useState<BlockInfo[]>(initialBlocks);
  const [selectedBlock, setSelectedBlock] = useState<BlockInfo | null>(null);
  const [showBlockDetails, setShowBlockDetails] = useState(false);
  const [isMining, setIsMining] = useState(false);
  const [pendingTransactions, setPendingTransactions] = useState(3);
  const { toast } = useToast();

  const handleViewBlockDetails = (block: BlockInfo) => {
    setSelectedBlock(block);
    setShowBlockDetails(true);
  };

  const handleMineTransactions = () => {
    if (pendingTransactions === 0) {
      toast({
        title: "No Pending Transactions",
        description: "There are no transactions to mine at this time",
        variant: "destructive"
      });
      return;
    }

    setIsMining(true);
    toast({
      title: "Mining Started",
      description: `Mining ${pendingTransactions} pending transactions...`,
    });

    // Simulate mining process
    setTimeout(() => {
      const newBlock: BlockInfo = {
        index: Math.max(...blocks.map(b => b.index)) + 1,
        hash: `0x${Math.random().toString(16).substring(2, 18)}`,
        timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
        transactions: pendingTransactions,
        verified: true
      };

      setBlocks([newBlock, ...blocks]);
      setPendingTransactions(0);
      setIsMining(false);
      
      toast({
        title: "Block Mined Successfully",
        description: `Block #${newBlock.index} has been added to the chain`,
      });
    }, 3000);
  };

  const handleVerifyChain = () => {
    toast({
      title: "Blockchain Verification",
      description: "Verifying entire blockchain integrity...",
    });

    // Simulate verification
    setTimeout(() => {
      toast({
        title: "Verification Complete",
        description: "Blockchain integrity verified successfully",
      });
    }, 2000);
  };

  const handleRefresh = () => {
    // Simulate adding new pending transactions
    setPendingTransactions(prev => prev + Math.floor(Math.random() * 3) + 1);
    toast({
      title: "Status Refreshed",
      description: "Blockchain status has been updated",
    });
  };

  return (
    <>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Blockchain Overview */}
        <Card className="matrix-bg">
          <CardHeader>
            <CardTitle className="flex items-center text-primary">
              <Link className="h-5 w-5 mr-2 cyber-glow" />
              Blockchain Overview
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Chain Status</span>
                <Badge variant="verified">
                  <Shield className="h-3 w-3 mr-1" />
                  Verified & Secure
                </Badge>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Total Blocks</span>
                <span className="font-bold text-primary">{blocks.length}</span>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Total Transactions</span>
                <span className="font-bold text-primary">
                  {blocks.reduce((sum, block) => sum + block.transactions, 0)}
                </span>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Mining Difficulty</span>
                <span className="font-bold text-primary">4</span>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Pending Transactions</span>
                <Badge variant={pendingTransactions > 0 ? "processing" : "success"}>
                  <Zap className="h-3 w-3 mr-1" />
                  {pendingTransactions} pending
                </Badge>
              </div>
              
              <div className="pt-4 space-y-2">
                <Button 
                  variant="cyber" 
                  className="w-full"
                  onClick={handleMineTransactions}
                  disabled={isMining || pendingTransactions === 0}
                >
                  {isMining ? (
                    <>
                      <Pause className="h-4 w-4 mr-2" />
                      Mining... ({pendingTransactions} TX)
                    </>
                  ) : (
                    <>
                      <Play className="h-4 w-4 mr-2" />
                      Mine Pending Transactions
                    </>
                  )}
                </Button>
                
                <div className="flex space-x-2">
                  <Button 
                    variant="forensic" 
                    className="flex-1"
                    onClick={handleVerifyChain}
                  >
                    <Shield className="h-4 w-4 mr-2" />
                    Verify Chain
                  </Button>
                  <Button 
                    variant="forensic"
                    onClick={handleRefresh}
                  >
                    <RefreshCw className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Recent Blocks */}
        <Card className="matrix-bg">
          <CardHeader>
            <CardTitle className="flex items-center text-primary">
              <Database className="h-5 w-5 mr-2" />
              Recent Blocks
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {blocks.slice(0, 5).map((block) => (
                <BlockCard 
                  key={block.index} 
                  block={block}
                  onViewDetails={handleViewBlockDetails}
                />
              ))}
              
              <Button 
                variant="forensic" 
                className="w-full mt-4"
                onClick={() => toast({
                  title: "Full Blockchain View",
                  description: "Opening complete blockchain explorer...",
                })}
              >
                View Full Blockchain ({blocks.length} blocks)
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Block Details Modal */}
      <BlockDetailsModal
        block={selectedBlock}
        isOpen={showBlockDetails}
        onClose={() => setShowBlockDetails(false)}
      />
    </>
  );
};