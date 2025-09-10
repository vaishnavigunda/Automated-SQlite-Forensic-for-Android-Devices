import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { 
  Plus, 
  FileText, 
  User, 
  Clock, 
  AlertTriangle,
  CheckCircle,
  Eye,
  Edit,
  MoreHorizontal,
  Search,
  Filter
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface CaseItem {
  id: string;
  caseNumber: string;
  title: string;
  investigator: string;
  priority: "low" | "medium" | "high" | "critical";
  status: "active" | "processing" | "suspended" | "closed";
  createdDate: string;
  evidenceCount: number;
}

const initialCases: CaseItem[] = [
  {
    id: "case-001",
    caseNumber: "CASE-2024-001",
    title: "Mobile Device Investigation",
    investigator: "John Smith",
    priority: "high",
    status: "active",
    createdDate: "2024-09-01",
    evidenceCount: 23
  },
  {
    id: "case-002", 
    caseNumber: "CASE-2024-002",
    title: "Network Intrusion Analysis",
    investigator: "Sarah Johnson",
    priority: "critical",
    status: "processing",
    createdDate: "2024-08-28",
    evidenceCount: 45
  },
  {
    id: "case-003",
    caseNumber: "CASE-2024-003", 
    title: "Digital Financial Fraud",
    investigator: "Mike Davis",
    priority: "high",
    status: "active",
    createdDate: "2024-08-25",
    evidenceCount: 67
  }
];

const getPriorityVariant = (priority: string) => {
  switch (priority) {
    case "critical": return "critical";
    case "high": return "warning";
    case "medium": return "default";
    case "low": return "secondary";
    default: return "outline";
  }
};

const getStatusVariant = (status: string) => {
  switch (status) {
    case "active": return "success";
    case "processing": return "processing";
    case "suspended": return "warning";
    case "closed": return "secondary";
    default: return "outline";
  }
};

const CaseDetailsModal = ({ caseItem, isOpen, onClose }: { 
  caseItem: CaseItem | null, 
  isOpen: boolean, 
  onClose: () => void 
}) => {
  if (!caseItem) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="text-primary">{caseItem.caseNumber} - Case Details</DialogTitle>
        </DialogHeader>
        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>Case Title</Label>
              <p className="text-sm font-medium">{caseItem.title}</p>
            </div>
            <div>
              <Label>Lead Investigator</Label>
              <p className="text-sm font-medium">{caseItem.investigator}</p>
            </div>
            <div>
              <Label>Priority Level</Label>
              <Badge variant={getPriorityVariant(caseItem.priority)}>
                {caseItem.priority.toUpperCase()}
              </Badge>
            </div>
            <div>
              <Label>Current Status</Label>
              <Badge variant={getStatusVariant(caseItem.status)}>
                {caseItem.status.toUpperCase()}
              </Badge>
            </div>
          </div>
          
          <div className="border-t pt-4">
            <h4 className="font-semibold mb-2">Case Statistics</h4>
            <div className="grid grid-cols-3 gap-4 text-center">
              <div className="bg-card p-3 rounded">
                <div className="text-2xl font-bold text-primary">{caseItem.evidenceCount}</div>
                <div className="text-xs text-muted-foreground">Evidence Items</div>
              </div>
              <div className="bg-card p-3 rounded">
                <div className="text-2xl font-bold text-secondary">3</div>
                <div className="text-xs text-muted-foreground">Devices Analyzed</div>
              </div>
              <div className="bg-card p-3 rounded">
                <div className="text-2xl font-bold text-warning">12</div>
                <div className="text-xs text-muted-foreground">Days Active</div>
              </div>
            </div>
          </div>

          <div className="flex space-x-2">
            <Button variant="cyber" className="flex-1">
              <FileText className="h-4 w-4 mr-2" />
              Generate Report
            </Button>
            <Button variant="forensic">
              <Edit className="h-4 w-4 mr-2" />
              Edit Case
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

const NewCaseModal = ({ isOpen, onClose, onSubmit }: { 
  isOpen: boolean, 
  onClose: () => void,
  onSubmit: (caseData: any) => void
}) => {
  const [formData, setFormData] = useState({
    caseNumber: "",
    title: "",
    investigator: "",
    priority: "medium",
    description: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      ...formData,
      id: `case-${Date.now()}`,
      status: "active",
      createdDate: new Date().toISOString().split('T')[0],
      evidenceCount: 0
    });
    setFormData({
      caseNumber: "",
      title: "",
      investigator: "",
      priority: "medium",
      description: ""
    });
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="text-primary">Create New Case</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="caseNumber">Case Number</Label>
            <Input
              id="caseNumber"
              value={formData.caseNumber}
              onChange={(e) => setFormData({...formData, caseNumber: e.target.value})}
              placeholder="CASE-2024-XXX"
              required
            />
          </div>
          
          <div>
            <Label htmlFor="title">Case Title</Label>
            <Input
              id="title"
              value={formData.title}
              onChange={(e) => setFormData({...formData, title: e.target.value})}
              placeholder="Brief description of the case"
              required
            />
          </div>
          
          <div>
            <Label htmlFor="investigator">Lead Investigator</Label>
            <Input
              id="investigator"
              value={formData.investigator}
              onChange={(e) => setFormData({...formData, investigator: e.target.value})}
              placeholder="Investigator name"
              required
            />
          </div>
          
          <div>
            <Label htmlFor="priority">Priority Level</Label>
            <Select value={formData.priority} onValueChange={(value) => setFormData({...formData, priority: value})}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="low">Low</SelectItem>
                <SelectItem value="medium">Medium</SelectItem>
                <SelectItem value="high">High</SelectItem>
                <SelectItem value="critical">Critical</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <div>
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => setFormData({...formData, description: e.target.value})}
              placeholder="Detailed case description..."
              rows={3}
            />
          </div>
          
          <div className="flex space-x-2 pt-4">
            <Button type="submit" variant="cyber" className="flex-1">
              <Plus className="h-4 w-4 mr-2" />
              Create Case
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

const CaseCard = ({ 
  caseItem, 
  onViewCase, 
  onEditCase 
}: { 
  caseItem: CaseItem,
  onViewCase: (caseItem: CaseItem) => void,
  onEditCase: (caseItem: CaseItem) => void
}) => (
  <Card className="hover:bg-card/80 transition-all duration-300 border-primary/10 hover:border-primary/30">
    <CardHeader className="pb-3">
      <div className="flex items-start justify-between">
        <div className="space-y-1">
          <CardTitle className="text-lg text-primary">{caseItem.caseNumber}</CardTitle>
          <p className="text-sm text-muted-foreground">{caseItem.title}</p>
        </div>
        <Button variant="ghost" size="icon">
          <MoreHorizontal className="h-4 w-4" />
        </Button>
      </div>
      <div className="flex items-center space-x-2">
        <Badge variant={getPriorityVariant(caseItem.priority)}>
          {caseItem.priority.toUpperCase()}
        </Badge>
        <Badge variant={getStatusVariant(caseItem.status)}>
          {caseItem.status.toUpperCase()}
        </Badge>
      </div>
    </CardHeader>
    <CardContent className="pt-0">
      <div className="space-y-3">
        <div className="flex items-center text-sm text-muted-foreground">
          <User className="h-4 w-4 mr-2" />
          {caseItem.investigator}
        </div>
        <div className="flex items-center text-sm text-muted-foreground">
          <Clock className="h-4 w-4 mr-2" />
          Created: {caseItem.createdDate}
        </div>
        <div className="flex items-center text-sm text-primary">
          <FileText className="h-4 w-4 mr-2" />
          {caseItem.evidenceCount} Evidence Items
        </div>
      </div>
      <div className="flex items-center space-x-2 mt-4">
        <Button 
          variant="cyber" 
          size="sm" 
          className="flex-1"
          onClick={() => onViewCase(caseItem)}
        >
          <Eye className="h-4 w-4 mr-1" />
          View Case
        </Button>
        <Button 
          variant="forensic" 
          size="sm"
          onClick={() => onEditCase(caseItem)}
        >
          <Edit className="h-4 w-4" />
        </Button>
      </div>
    </CardContent>
  </Card>
);

export const CaseManagement = () => {
  const [cases, setCases] = useState<CaseItem[]>(initialCases);
  const [selectedCase, setSelectedCase] = useState<CaseItem | null>(null);
  const [showCaseDetails, setShowCaseDetails] = useState(false);
  const [showNewCaseModal, setShowNewCaseModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const { toast } = useToast();

  const filteredCases = cases.filter(caseItem => {
    const matchesSearch = caseItem.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         caseItem.caseNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         caseItem.investigator.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesFilter = filterStatus === "all" || caseItem.status === filterStatus;
    
    return matchesSearch && matchesFilter;
  });

  const handleViewCase = (caseItem: CaseItem) => {
    setSelectedCase(caseItem);
    setShowCaseDetails(true);
    toast({
      title: "Case Opened",
      description: `Viewing details for ${caseItem.caseNumber}`,
    });
  };

  const handleEditCase = (caseItem: CaseItem) => {
    toast({
      title: "Edit Mode",
      description: `Editing case ${caseItem.caseNumber}`,
    });
  };

  const handleCreateCase = (newCaseData: any) => {
    setCases([newCaseData, ...cases]);
    toast({
      title: "Case Created Successfully",
      description: `${newCaseData.caseNumber} has been added to the system`,
    });
  };

  return (
    <>
      <Card className="matrix-bg">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-xl text-primary">Active Investigations</CardTitle>
              <p className="text-sm text-muted-foreground">Manage forensic cases and their status</p>
            </div>
            <Button 
              variant="cyber"
              onClick={() => setShowNewCaseModal(true)}
            >
              <Plus className="h-4 w-4 mr-2" />
              New Case
            </Button>
          </div>
          
          {/* Search and Filter Controls */}
          <div className="flex items-center space-x-4 mt-4">
            <div className="flex-1">
              <Input
                placeholder="Search cases, investigators, or case numbers..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full"
              />
            </div>
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="processing">Processing</SelectItem>
                <SelectItem value="suspended">Suspended</SelectItem>
                <SelectItem value="closed">Closed</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4">
            {filteredCases.map((caseItem) => (
              <CaseCard 
                key={caseItem.id} 
                caseItem={caseItem}
                onViewCase={handleViewCase}
                onEditCase={handleEditCase}
              />
            ))}
          </div>
          
          {filteredCases.length === 0 && (
            <div className="text-center py-8">
              <p className="text-muted-foreground">No cases match your search criteria</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Case Details Modal */}
      <CaseDetailsModal
        caseItem={selectedCase}
        isOpen={showCaseDetails}
        onClose={() => setShowCaseDetails(false)}
      />

      {/* New Case Modal */}
      <NewCaseModal
        isOpen={showNewCaseModal}
        onClose={() => setShowNewCaseModal(false)}
        onSubmit={handleCreateCase}
      />
    </>
  );
};