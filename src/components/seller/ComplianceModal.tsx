import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { CheckCircle, AlertTriangle, Upload, Calendar as CalendarIcon, FileText, Shield } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { format } from 'date-fns';

import { getInitials, safeString, safeNumber, safeSplit, safeFilterText } from '@/utils/safe-operations';
import { safeUserDisplay, safeVendorDisplay, safeProductDisplay, safeRatingDisplay } from '@/utils/runtime-safety';
interface ComplianceModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface Certificate {
  id: string;
  name: string;
  type: 'BIS' | 'FSSAI' | 'ISI' | 'CE' | 'FCC';
  status: 'valid' | 'expiring' | 'expired' | 'pending';
  issuedDate: Date;
  expiryDate: Date;
  certificateNumber: string;
  issuingAuthority: string;
  categories: string[];
}

const mockCertificates: Certificate[] = [
  {
    id: '1',
    name: 'BIS Certification',
    type: 'BIS',
    status: 'valid',
    issuedDate: new Date('2023-06-15'),
    expiryDate: new Date('2025-06-15'),
    certificateNumber: 'BIS/R-1234567',
    issuingAuthority: 'Bureau of Indian Standards',
    categories: ['Electronics', 'Mobile Accessories']
  },
  {
    id: '2',
    name: 'FSSAI License',
    type: 'FSSAI',
    status: 'expiring',
    issuedDate: new Date('2022-03-10'),
    expiryDate: new Date('2024-12-31'),
    certificateNumber: 'FSSAI/LIC/12345678',
    issuingAuthority: 'Food Safety and Standards Authority of India',
    categories: ['Food & Beverages', 'Packaged Foods']
  },
  {
    id: '3',
    name: 'ISI Mark Certificate',
    type: 'ISI',
    status: 'pending',
    issuedDate: new Date('2024-01-01'),
    expiryDate: new Date('2026-01-01'),
    certificateNumber: 'ISI/PENDING/001',
    issuingAuthority: 'Bureau of Indian Standards',
    categories: ['Textiles', 'Home Decor']
  }
];

export const ComplianceModal: React.FC<ComplianceModalProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedCertificate, setSelectedCertificate] = useState<Certificate | null>(null);
  const [newCertificate, setNewCertificate] = useState({
    name: '',
    type: '',
    certificateNumber: '',
    issuingAuthority: '',
    issuedDate: undefined as Date | undefined,
    expiryDate: undefined as Date | undefined,
    categories: [] as string[]
  });
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);
  const { toast } = useToast();

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'valid': return 'default';
      case 'expiring': return 'destructive';
      case 'expired': return 'secondary';
      case 'pending': return 'outline';
      default: return 'secondary';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'valid': return <CheckCircle className="h-4 w-4 text-success" />;
      case 'expiring': return <AlertTriangle className="h-4 w-4 text-accent" />;
      case 'expired': return <AlertTriangle className="h-4 w-4 text-destructive" />;
      case 'pending': return <AlertTriangle className="h-4 w-4 text-primary" />;
      default: return <FileText className="h-4 w-4" />;
    }
  };

  const calculateComplianceScore = () => {
    const totalCerts = mockCertificates?.length;
    const validCerts = mockCertificates?.filter(cert => cert.status === 'valid').length;
    return Math.round((validCerts / totalCerts) * 100);
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []);
    setUploadedFiles(prev => [...prev, ...files]);
  };

  const handleAddCertificate = () => {
    if (!newCertificate.name || !newCertificate.certificateNumber) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields",
        variant: "destructive"
      });
      return;
    }

    toast({
      title: "Certificate Added",
      description: `${newCertificate.name} has been submitted for verification`,
    });

    // Reset form
    setNewCertificate({
      name: '',
      type: '',
      certificateNumber: '',
      issuingAuthority: '',
      issuedDate: undefined,
      expiryDate: undefined,
      categories: []
    });
    setUploadedFiles([]);
    setActiveTab('overview');
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Compliance & Certifications</DialogTitle>
        </DialogHeader>

        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="certificates">Certificates</TabsTrigger>
            <TabsTrigger value="add">Add Certificate</TabsTrigger>
            <TabsTrigger value="requirements">Requirements</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center gap-3">
                    <Shield className="h-8 w-8 text-success" />
                    <div>
                      <p className="text-sm font-medium">Compliance Score</p>
                      <p className="text-2xl font-bold">{calculateComplianceScore()}%</p>
                    </div>
                  </div>
                  <Progress value={calculateComplianceScore()} className="mt-3" />
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center gap-3">
                    <CheckCircle className="h-8 w-8 text-primary" />
                    <div>
                      <p className="text-sm font-medium">Valid Certificates</p>
                      <p className="text-2xl font-bold">
                        {mockCertificates?.filter(cert => cert.status === 'valid').length}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center gap-3">
                    <AlertTriangle className="h-8 w-8 text-accent" />
                    <div>
                      <p className="text-sm font-medium">Expiring Soon</p>
                      <p className="text-2xl font-bold">
                        {mockCertificates?.filter(cert => cert.status === 'expiring').length}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Certificate Status Summary</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockCertificates?.map(cert => (
                    <div key={cert.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center gap-3">
                        {getStatusIcon(cert.status)}
                        <div>
                          <h4 className="font-medium">{cert.name}</h4>
                          <p className="text-sm text-muted-foreground">
                            {cert.certificateNumber} • Expires {format(cert.expiryDate, 'MMM dd, yyyy')}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="text-right">
                          <Badge variant={getStatusColor(cert.status) as any}>
                            {cert.status}
                          </Badge>
                          <p className="text-xs text-muted-foreground mt-1">
                            {cert.categories.join(', ')}
                          </p>
                        </div>
                        <Button variant="outline" size="sm" onClick={() => setSelectedCertificate(cert)}>
                          View
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="certificates" className="space-y-4">
            <div className="grid gap-4">
              {mockCertificates?.map(cert => (
                <Card key={cert.id}>
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex items-center gap-3">
                        {getStatusIcon(cert.status)}
                        <div>
                          <h4 className="font-semibold">{cert.name}</h4>
                          <p className="text-sm text-muted-foreground">{cert.issuingAuthority}</p>
                        </div>
                      </div>
                      <Badge variant={getStatusColor(cert.status) as any}>
                        {cert.status}
                      </Badge>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                      <div>
                        <p className="text-sm font-medium">Certificate Number</p>
                        <p className="text-sm text-muted-foreground">{cert.certificateNumber}</p>
                      </div>
                      <div>
                        <p className="text-sm font-medium">Issued Date</p>
                        <p className="text-sm text-muted-foreground">{format(cert.issuedDate, 'MMM dd, yyyy')}</p>
                      </div>
                      <div>
                        <p className="text-sm font-medium">Expiry Date</p>
                        <p className="text-sm text-muted-foreground">{format(cert.expiryDate, 'MMM dd, yyyy')}</p>
                      </div>
                      <div>
                        <p className="text-sm font-medium">Valid Days</p>
                        <p className="text-sm text-muted-foreground">
                          {Math.ceil((cert.expiryDate.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))} days
                        </p>
                      </div>
                    </div>

                    <div className="mb-4">
                      <p className="text-sm font-medium mb-2">Applicable Categories</p>
                      <div className="flex flex-wrap gap-2">
                        {cert.categories?.map(category => (
                          <Badge key={category} variant="secondary">{category}</Badge>
                        ))}
                      </div>
                    </div>

                    <div className="flex justify-end space-x-2">
                      <Button variant="outline" size="sm">Download</Button>
                      <Button variant="outline" size="sm">Renew</Button>
                      <Button variant="outline" size="sm">Edit</Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="add" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Add New Certificate</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="cert-name">Certificate Name *</Label>
                      <Input
                        id="cert-name"
                        placeholder="e.g., BIS Certification"
                        value={newCertificate.name}
                        onChange={(e) => setNewCertificate(prev => ({ ...prev, name: e.target.value }))}
                      />
                    </div>

                    <div>
                      <Label htmlFor="cert-type">Certificate Type</Label>
                      <Select value={newCertificate.type} onValueChange={(value) => setNewCertificate(prev => ({ ...prev, type: value }))}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select certificate type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="BIS">BIS (Bureau of Indian Standards)</SelectItem>
                          <SelectItem value="FSSAI">FSSAI (Food Safety)</SelectItem>
                          <SelectItem value="ISI">ISI Mark</SelectItem>
                          <SelectItem value="CE">CE Mark</SelectItem>
                          <SelectItem value="FCC">FCC Certification</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label htmlFor="cert-number">Certificate Number *</Label>
                      <Input
                        id="cert-number"
                        placeholder="Certificate number"
                        value={newCertificate.certificateNumber}
                        onChange={(e) => setNewCertificate(prev => ({ ...prev, certificateNumber: e.target.value }))}
                      />
                    </div>

                    <div>
                      <Label htmlFor="issuing-authority">Issuing Authority</Label>
                      <Input
                        id="issuing-authority"
                        placeholder="e.g., Bureau of Indian Standards"
                        value={newCertificate.issuingAuthority}
                        onChange={(e) => setNewCertificate(prev => ({ ...prev, issuingAuthority: e.target.value }))}
                      />
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <Label>Issued Date</Label>
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button variant="outline" className="w-full justify-start text-left font-normal">
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {newCertificate.issuedDate ? format(newCertificate.issuedDate, 'PPP') : 'Select date'}
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0">
                          <Calendar
                            mode="single"
                            selected={newCertificate.issuedDate}
                            onSelect={(date) => setNewCertificate(prev => ({ ...prev, issuedDate: date }))}
                            initialFocus
                          />
                        </PopoverContent>
                      </Popover>
                    </div>

                    <div>
                      <Label>Expiry Date</Label>
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button variant="outline" className="w-full justify-start text-left font-normal">
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {newCertificate.expiryDate ? format(newCertificate.expiryDate, 'PPP') : 'Select date'}
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0">
                          <Calendar
                            mode="single"
                            selected={newCertificate.expiryDate}
                            onSelect={(date) => setNewCertificate(prev => ({ ...prev, expiryDate: date }))}
                            initialFocus
                          />
                        </PopoverContent>
                      </Popover>
                    </div>
                  </div>
                </div>

                <div>
                  <Label htmlFor="certificate-files">Upload Certificate Documents</Label>
                  <div className="mt-2 border-2 border-dashed border-muted-foreground/25 rounded-lg p-6 text-center">
                    <Upload className="mx-auto h-8 w-8 text-muted-foreground" />
                    <div className="mt-2">
                      <label htmlFor="certificate-files" className="cursor-pointer">
                        <span className="text-primary hover:text-primary/80">Click to upload</span>
                        <span className="text-muted-foreground"> or drag and drop</span>
                      </label>
                      <input
                        id="certificate-files"
                        type="file"
                        className="hidden"
                        multiple
                        accept=".pdf,.jpg,.png,.doc,.docx"
                        onChange={handleFileUpload}
                      />
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">
                      PDF, JPG, PNG, DOC up to 10MB each
                    </p>
                  </div>
                </div>

                {uploadedFiles?.length > 0 && (
                  <div>
                    <Label>Uploaded Files</Label>
                    <div className="mt-2 space-y-1">
                      {uploadedFiles?.map((file, index) => (
                        <div key={index} className="flex items-center gap-2 text-sm">
                          <CheckCircle className="h-4 w-4 text-success" />
                          {file.name}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="flex justify-end space-x-2">
                  <Button variant="outline" onClick={() => setActiveTab('overview')}>
                    Cancel
                  </Button>
                  <Button onClick={handleAddCertificate}>
                    Add Certificate
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="requirements" className="space-y-4">
            <div className="grid gap-4">
              <Card>
                <CardHeader>
                  <CardTitle>Category-wise Compliance Requirements</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="p-4 border rounded-lg">
                    <h4 className="font-semibold mb-3 flex items-center gap-2">
                      <Shield className="h-5 w-5" />
                      Electronics & Mobile Accessories
                    </h4>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm">BIS Certification</span>
                        <Badge variant="outline">Mandatory</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm">CE Mark (for imported goods)</span>
                        <Badge variant="secondary">Conditional</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm">EMC/EMI Compliance</span>
                        <Badge variant="outline">Mandatory</Badge>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 border rounded-lg">
                    <h4 className="font-semibold mb-3 flex items-center gap-2">
                      <Shield className="h-5 w-5" />
                      Food & Beverages
                    </h4>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm">FSSAI License</span>
                        <Badge variant="outline">Mandatory</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Nutritional Information</span>
                        <Badge variant="outline">Mandatory</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Organic Certification</span>
                        <Badge variant="secondary">Optional</Badge>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 border rounded-lg">
                    <h4 className="font-semibold mb-3 flex items-center gap-2">
                      <Shield className="h-5 w-5" />
                      Textiles & Apparel
                    </h4>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm">ISI Mark</span>
                        <Badge variant="secondary">Recommended</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Eco-Tex Standard</span>
                        <Badge variant="secondary">Optional</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Size Standards (BIS)</span>
                        <Badge variant="outline">Mandatory</Badge>
                      </div>
                     </div>
                   </div>
                 </CardContent>
               </Card>
             </div>
           </TabsContent>
         </Tabs>
       </DialogContent>
     </Dialog>
   );
 };