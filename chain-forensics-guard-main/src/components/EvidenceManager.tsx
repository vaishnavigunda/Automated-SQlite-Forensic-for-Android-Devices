import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { 
  Plus, 
  HardDrive, 
  Image, 
  MessageSquare, 
  FileText, 
  Smartphone,
  Shield,
  Search,
  Download,
  Eye,
  CheckCircle,
  AlertTriangle,
  Upload,
  Trash2
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface EvidenceItem {
  id: string;
  caseId: string;
  fileName: string;
  type: "image" | "message" | "file" | "log";
  size: string;
  dateAcquired: string;
  device: string;
  verified: boolean;
  analyzed: boolean;
}

const initialEvidence: EvidenceItem[] = [
  {
    id: "ev-001",
    caseId: "case-001",
    fileName: "IMG_20240901_142315.jpg",
    type: "image",
    size: "2.4 MB",
    dateAcquired: "2024-09-01 14:23:15",
    device: "Samsung Galaxy S21",
    verified: true,
    analyzed: true
  },
  {
    id: "ev-002",
    caseId: "case-001", 
    fileName: "whatsapp_messages.db",
    type: "message",
    size: "12.8 MB",
    dateAcquired: "2024-09-01 15:30:22",
    device: "Samsung Galaxy S21",
    verified: true,
    analyzed: false
  },
  {
    id: "ev-003",
    caseId: "case-002",
    fileName: "system_logs.txt",
    type: "log",
    size: "5.2 MB", 
    dateAcquired: "2024-08-28 09:15:33",
    device: "Dell Laptop",
    verified: false,
    analyzed: false
  }
];

const getTypeIcon = (type: string) => {
  switch (type) {
    case "image": return <Image className="h-4 w-4" />;
    case "message": return <MessageSquare className="h-4 w-4" />;
    case "file": return <FileText className="h-4 w-4" />;
    case "log": return <HardDrive className="h-4 w-4" />;
    default: return <FileText className="h-4 w-4" />;
  }
};

const getTypeVariant = (type: string) => {
  switch (type) {
    case "image": return "default";
    case "message": return "secondary";
    case "file": return "outline";
    case "log": return "processing";
    default: return "outline";
  }
};

const EvidenceDetailsModal = ({ evidence, isOpen, onClose, onVerify, onAnalyze }: { 
  evidence: EvidenceItem | null,
  isOpen: boolean,
  onClose: () => void,
  onVerify: (id: string) => void,
  onAnalyze: (id: string) => void
}) => {
  if (!evidence) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="text-primary flex items-center">
            {getTypeIcon(evidence.type)}
            <span className="ml-2">{evidence.fileName}</span>
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>Evidence Type</Label>
              <Badge variant={getTypeVariant(evidence.type)}>
                {evidence.type.toUpperCase()}
              </Badge>
            </div>
            <div>
              <Label>File Size</Label>
              <p className="text-sm font-mono">{evidence.size}</p>
            </div>
            <div>
              <Label>Source Device</Label>
              <p className="text-sm font-medium">{evidence.device}</p>
            </div>
            <div>
              <Label>Date Acquired</Label>
              <p className="text-sm font-mono">{evidence.dateAcquired}</p>
            </div>
          </div>
          
          <div className="border-t pt-4">
            <h4 className="font-semibold mb-4">Blockchain Verification</h4>
            <div className="bg-card p-4 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm">Chain of Custody</span>
                <Badge variant={evidence.verified ? "verified" : "warning"}>
                  {evidence.verified ? <CheckCircle className="h-3 w-3 mr-1" /> : <AlertTriangle className="h-3 w-3 mr-1" />}
                  {evidence.verified ? "Verified" : "Pending"}
                </Badge>
              </div>
              <p className="text-xs text-muted-foreground font-mono">
                Hash: 0x7a8d9c2f1e3b4a5d6f8e9c1a2b3d4e5f6789abcd
              </p>
            </div>
          </div>

          <div className="border-t pt-4">
            <h4 className="font-semibold mb-4">Analysis Status</h4>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm">Forensic Analysis</span>
                <Badge variant={evidence.analyzed ? "success" : "processing"}>
                  {evidence.analyzed ? "Complete" : "In Queue"}
                </Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">GDPR Compliance Check</span>
                <Badge variant="success">Passed</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Metadata Extraction</span>
                <Badge variant={evidence.analyzed ? "success" : "processing"}>
                  {evidence.analyzed ? "Complete" : "Pending"}
                </Badge>
              </div>
            </div>
          </div>

          <div className="flex space-x-2">
            {!evidence.verified && (
              <Button 
                variant="success" 
                className="flex-1"
                onClick={() => onVerify(evidence.id)}
              >
                <Shield className="h-4 w-4 mr-2" />
                Verify on Blockchain
              </Button>
            )}
            {!evidence.analyzed && (
              <Button 
                variant="cyber" 
                className="flex-1"
                onClick={() => onAnalyze(evidence.id)}
              >
                <Search className="h-4 w-4 mr-2" />
                Start Analysis
              </Button>
            )}
            <Button variant="forensic">
              <Download className="h-4 w-4 mr-2" />
              Download
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

const AddEvidenceModal = ({ isOpen, onClose, onSubmit }: { 
  isOpen: boolean,
  onClose: () => void,
  onSubmit: (evidenceData: any) => void
}) => {
  const [formData, setFormData] = useState({
    fileName: "",
    type: "file" as const,
    caseId: "",
    device: "",
    size: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      ...formData,
      id: `ev-${Date.now()}`,
      dateAcquired: new Date().toISOString(),
      verified: false,
      analyzed: false
    });
    setFormData({
      fileName: "",
      type: "file",
      caseId: "",
      device: "",
      size: ""
    });
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="text-primary">Add New Evidence</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="fileName">File Name</Label>
            <Input
              id="fileName"
              value={formData.fileName}
              onChange={(e) => setFormData({...formData, fileName: e.target.value})}
              placeholder="evidence_file.jpg"
              required
            />
          </div>
          
          <div>
            <Label htmlFor="type">Evidence Type</Label>
            <Select value={formData.type} onValueChange={(value: any) => setFormData({...formData, type: value})}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="image">Image</SelectItem>
                <SelectItem value="message">Message</SelectItem>
                <SelectItem value="file">File</SelectItem>
                <SelectItem value="log">Log</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <div>
            <Label htmlFor="caseId">Case ID</Label>
            <Input
              id="caseId"
              value={formData.caseId}
              onChange={(e) => setFormData({...formData, caseId: e.target.value})}
              placeholder="case-001"
              required
            />
          </div>
          
          <div>
            <Label htmlFor="device">Source Device</Label>
            <Input
              id="device"
              value={formData.device}
              onChange={(e) => setFormData({...formData, device: e.target.value})}
              placeholder="Samsung Galaxy S21"
              required
            />
          </div>
          
          <div>
            <Label htmlFor="size">File Size</Label>
            <Input
              id="size"
              value={formData.size}
              onChange={(e) => setFormData({...formData, size: e.target.value})}
              placeholder="2.4 MB"
              required
            />
          </div>
          
          <div className="flex space-x-2 pt-4">
            <Button type="submit" variant="cyber" className="flex-1">
              <Plus className="h-4 w-4 mr-2" />
              Add Evidence
            </Button>
            <Button type="button" variant="forensic" onClick={onClose}>
              Cancel
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

const EvidenceCard = ({ 
  evidence, 
  onView, 
  onVerify, 
  onAnalyze, 
  onDelete 
}: { 
  evidence: EvidenceItem,
  onView: (evidence: EvidenceItem) => void,
  onVerify: (id: string) => void,
  onAnalyze: (id: string) => void,
  onDelete: (id: string) => void
}) => (
  <Card className="hover:bg-card/80 transition-all duration-300 border-primary/10 hover:border-primary/30">
    <CardHeader className="pb-3">
      <div className="flex items-start justify-between">
        <div className="space-y-1">
          <CardTitle className="text-sm font-mono text-primary">{evidence.fileName}</CardTitle>
          <p className="text-xs text-muted-foreground">{evidence.device}</p>
        </div>
        <Badge variant={getTypeVariant(evidence.type)}>
          {getTypeIcon(evidence.type)}
          <span className="ml-1">{evidence.type}</span>
        </Badge>
      </div>
    </CardHeader>
    <CardContent className="pt-0">
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs">
          <span className="text-muted-foreground">Size</span>
          <span className="font-mono">{evidence.size}</span>
        </div>
        <div className="flex items-center justify-between text-xs">
          <span className="text-muted-foreground">Acquired</span>
          <span className="font-mono">{evidence.dateAcquired.split('T')[0]}</span>
        </div>
        
        <div className="flex items-center space-x-2 pt-2">
          <Badge variant={evidence.verified ? "verified" : "warning"} className="text-xs">
            {evidence.verified ? <CheckCircle className="h-3 w-3 mr-1" /> : <AlertTriangle className="h-3 w-3 mr-1" />}
            {evidence.verified ? "Verified" : "Pending"}
          </Badge>
          <Badge variant={evidence.analyzed ? "success" : "processing"} className="text-xs">
            {evidence.analyzed ? "Analyzed" : "Queue"}
          </Badge>
        </div>
        
        <div className="flex items-center space-x-1 pt-2">
          <Button 
            variant="cyber" 
            size="sm" 
            className="flex-1 text-xs"
            onClick={() => onView(evidence)}
          >
            <Eye className="h-3 w-3 mr-1" />
            View
          </Button>
          {!evidence.verified && (
            <Button 
              variant="success" 
              size="sm"
              onClick={() => onVerify(evidence.id)}
            >
              <Shield className="h-3 w-3" />
            </Button>
          )}
          <Button 
            variant="critical" 
            size="sm"
            onClick={() => onDelete(evidence.id)}
          >
            <Trash2 className="h-3 w-3" />
          </Button>
        </div>
      </div>
    </CardContent>
  </Card>
);

export const EvidenceManager = () => {
  const [evidence, setEvidence] = useState<EvidenceItem[]>(initialEvidence);
  const [selectedEvidence, setSelectedEvidence] = useState<EvidenceItem | null>(null);
  const [showEvidenceDetails, setShowEvidenceDetails] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState<string>("all");
  const { toast } = useToast();

  const filteredEvidence = evidence.filter(item => {
    const matchesSearch = item.fileName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.device.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.caseId.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesFilter = filterType === "all" || item.type === filterType;
    
    return matchesSearch && matchesFilter;
  });

  const handleViewEvidence = (evidence: EvidenceItem) => {
    setSelectedEvidence(evidence);
    setShowEvidenceDetails(true);
  };

  const handleVerifyEvidence = (id: string) => {
    setEvidence(prev => prev.map(item => 
      item.id === id ? { ...item, verified: true } : item
    ));
    toast({
      title: "Evidence Verified",
      description: "Evidence has been added to blockchain for verification",
    });
  };

  const handleAnalyzeEvidence = (id: string) => {
    setEvidence(prev => prev.map(item => 
      item.id === id ? { ...item, analyzed: true } : item
    ));
    toast({
      title: "Analysis Started",
      description: "Evidence analysis pipeline has been initiated",
    });
  };

  const handleDeleteEvidence = (id: string) => {
    setEvidence(prev => prev.filter(item => item.id !== id));
    toast({
      title: "Evidence Removed",
      description: "Evidence item has been removed from the system",
      variant: "destructive"
    });
  };

  const handleAddEvidence = (newEvidence: any) => {
    setEvidence([newEvidence, ...evidence]);
    toast({
      title: "Evidence Added",
      description: `${newEvidence.fileName} has been added to the system`,
    });
  };

  return (
    <>
      <Card className="matrix-bg">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-xl text-primary">Digital Evidence</CardTitle>
              <p className="text-sm text-muted-foreground">Manage evidence items and analysis status</p>
            </div>
            <div className="flex items-center space-x-2">
              <Button 
                variant="forensic" 
                size="sm"
                onClick={() => setSearchTerm("")}
              >
                <Search className="h-4 w-4 mr-2" />
                Search
              </Button>
              <Button 
                variant="cyber"
                onClick={() => setShowAddModal(true)}
              >
                <Plus className="h-4 w-4 mr-2" />
                Add Evidence
              </Button>
            </div>
          </div>
          
          {/* Search and Filter Controls */}
          <div className="flex items-center space-x-4 mt-4">
            <div className="flex-1">
              <Input
                placeholder="Search evidence files, devices, or case IDs..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full"
              />
            </div>
            <Select value={filterType} onValueChange={setFilterType}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Filter by type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="image">Images</SelectItem>
                <SelectItem value="message">Messages</SelectItem>
                <SelectItem value="file">Files</SelectItem>
                <SelectItem value="log">Logs</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filteredEvidence.map((evidenceItem) => (
              <EvidenceCard 
                key={evidenceItem.id} 
                evidence={evidenceItem}
                onView={handleViewEvidence}
                onVerify={handleVerifyEvidence}
                onAnalyze={handleAnalyzeEvidence}
                onDelete={handleDeleteEvidence}
              />
            ))}
          </div>
          
          {filteredEvidence.length === 0 && (
            <div className="text-center py-8">
              <p className="text-muted-foreground">No evidence matches your search criteria</p>
            </div>
          )}
          
          <div className="flex items-center justify-center mt-6">
            <Button variant="forensic">
              View All Evidence ({evidence.length + 1500})
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Evidence Details Modal */}
      <EvidenceDetailsModal
        evidence={selectedEvidence}
        isOpen={showEvidenceDetails}
        onClose={() => setShowEvidenceDetails(false)}
        onVerify={handleVerifyEvidence}
        onAnalyze={handleAnalyzeEvidence}
      />

      {/* Add Evidence Modal */}
      <AddEvidenceModal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        onSubmit={handleAddEvidence}
      />
    </>
  );
};