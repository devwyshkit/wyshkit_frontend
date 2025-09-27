import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  FileText, 
  CheckCircle, 
  Clock, 
  AlertTriangle,
  Eye,
  Download,
  Phone,
  Mail,
  MapPin,
  Building2,
  CreditCard
} from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';

import { getInitials, safeString, safeNumber, safeSplit, safeFilterText } from '@/utils/safe-operations';
import { safeUserDisplay, safeVendorDisplay, safeProductDisplay, safeRatingDisplay } from '@/utils/runtime-safety';
const KAMOnboarding = () => {
  const [selectedApplication, setSelectedApplication] = useState<string | null>(null);

  const pendingApplications = [
    {
      id: 'app001',
      name: 'TechCrafts Studio',
      businessName: 'TechCrafts Electronics Pvt Ltd',
      email: 'admin@techcrafts.com',
      phone: '+91-98765-43210',
      category: 'Electronics',
      submittedAt: '2h ago',
      status: 'pending',
      documents: {
        gst: { status: 'verified', file: 'gst-certificate.pdf' },
        pan: { status: 'verified', file: 'pan-card.pdf' },
        shopPhoto: { status: 'pending', file: 'shop-photo.jpg' },
        bankStatement: { status: 'verified', file: 'bank-statement.pdf' }
      },
      businessInfo: {
        address: '123 Tech Park, Electronics City, Bangalore - 560100',
        gstNumber: '29AABCT1234D1Z5',
        panNumber: 'AABCT1234D',
        bankAccount: 'HDFC Bank - ****1234'
      }
    },
    {
      id: 'app002',
      name: 'Creative Hampers',
      businessName: 'Creative Hampers & Gifts Pvt Ltd',
      email: 'info@creativehampers.com',
      phone: '+91-87654-32109',
      category: 'Custom Hampers',
      submittedAt: '4h ago',
      status: 'documents_required',
      documents: {
        gst: { status: 'verified', file: 'gst-certificate.pdf' },
        pan: { status: 'address_mismatch', file: 'pan-card.pdf' },
        shopPhoto: { status: 'verified', file: 'shop-photo.jpg' },
        bankStatement: { status: 'pending', file: null }
      },
      businessInfo: {
        address: '456 Gift Street, Commercial Complex, Mumbai - 400001',
        gstNumber: '27AABCC5678E1F9',
        panNumber: 'AABCC5678E',
        bankAccount: 'ICICI Bank - ****5678'
      }
    }
  ];

  const getDocumentStatusColor = (status: string) => {
    switch (status) {
      case 'verified': return 'text-success bg-success/10';
      case 'pending': return 'text-warning bg-warning/10';
      case 'address_mismatch': return 'text-destructive bg-destructive/10';
      default: return 'text-muted-foreground bg-muted';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'verified': return <CheckCircle className="h-4 w-4" />;
      case 'pending': return <Clock className="h-4 w-4" />;
      case 'address_mismatch': return <AlertTriangle className="h-4 w-4" />;
      default: return <FileText className="h-4 w-4" />;
    }
  };

  return (
    <div className="p-4 space-y-6 bg-background min-h-screen">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Vendor Onboarding</h1>
          <p className="text-muted-foreground">Review and approve new vendor applications</p>
        </div>
        <Badge variant="secondary" className="bg-accent/20 text-accent">
          {pendingApplications?.length} pending
        </Badge>
      </div>

      {/* Pending Applications */}
      <div className="space-y-4">
        {pendingApplications?.map((application) => (
          <Card key={application.id} className="hover:shadow-md transition-shadow">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <Avatar className="h-12 w-12">
                    <AvatarFallback>
                      {application.name?.slice(0, 2)?.toUpperCase() || 'UN'}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="font-semibold text-foreground">{application.name}</h3>
                    <p className="text-sm text-muted-foreground">{application.businessName}</p>
                    <p className="text-xs text-muted-foreground">{application.category} • {application.submittedAt}</p>
                  </div>
                </div>
                <Badge variant={application.status === 'pending' ? 'default' : 'destructive'}>
                  {application.status === 'pending' ? 'Ready for Review' : 'Docs Required'}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Contact Information */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-3 bg-muted/30 rounded-lg">
                <div className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">{application.email}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">{application.phone}</span>
                </div>
              </div>

              {/* Document Status */}
              <div>
                <h4 className="font-medium mb-2">Document Verification</h4>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
                  {Object.entries(application.documents).map(([docType, doc]) => (
                    <div key={docType} className={`p-2 rounded-lg border ${getDocumentStatusColor(doc.status)}`}>
                      <div className="flex items-center gap-1 mb-1">
                        {getStatusIcon(doc.status)}
                        <span className="text-xs font-medium capitalize">
                          {docType?.replace(/([A-Z])/g, ' $1').trim()}
                        </span>
                      </div>
                      {doc.file && (
                        <Button size="sm" variant="ghost" className="h-6 w-full text-xs">
                          <Eye className="h-3 w-3 mr-1" />
                          View
                        </Button>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Business Information */}
              <div className="space-y-2">
                <h4 className="font-medium">Business Details</h4>
                <div className="text-sm space-y-1">
                  <div className="flex items-start gap-2">
                    <MapPin className="h-4 w-4 text-muted-foreground mt-0.5" />
                    <span>{application.businessInfo.address}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Building2 className="h-4 w-4 text-muted-foreground" />
                    <span>GST: {application.businessInfo.gstNumber}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CreditCard className="h-4 w-4 text-muted-foreground" />
                    <span>{application.businessInfo.bankAccount}</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-2 pt-2">
                <Dialog>
                  <DialogTrigger asChild>
                    <Button className="flex-1" onClick={() => setSelectedApplication(application.id)}>
                      Review Application
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                    <DialogHeader>
                      <DialogTitle>Review Application - {application.name}</DialogTitle>
                    </DialogHeader>
                    <div className="space-y-6">
                      <Tabs defaultValue="documents" className="w-full">
                        <TabsList className="grid w-full grid-cols-3">
                          <TabsTrigger value="documents">Documents</TabsTrigger>
                          <TabsTrigger value="business">Business Info</TabsTrigger>
                          <TabsTrigger value="moq">MOQ Settings</TabsTrigger>
                        </TabsList>
                        <TabsContent value="documents" className="space-y-4">
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {Object.entries(application.documents).map(([docType, doc]) => (
                              <Card key={docType}>
                                <CardHeader className="pb-2">
                                  <div className="flex items-center justify-between">
                                    <h4 className="font-medium capitalize">
                                      {docType?.replace(/([A-Z])/g, ' $1').trim()}
                                    </h4>
                                    <Badge className={getDocumentStatusColor(doc.status)}>
                                      {doc.status?.replace('_', ' ')}
                                    </Badge>
                                  </div>
                                </CardHeader>
                                <CardContent>
                                  {doc.file ? (
                                    <div className="space-y-2">
                                      <div className="bg-muted/50 p-3 rounded text-center">
                                        <FileText className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                                        <p className="text-sm">{doc.file}</p>
                                      </div>
                                      <div className="flex gap-2">
                                        <Button size="sm" variant="outline" className="flex-1">
                                          <Eye className="h-4 w-4 mr-1" />
                                          View
                                        </Button>
                                        <Button size="sm" variant="outline" className="flex-1">
                                          <Download className="h-4 w-4 mr-1" />
                                          Download
                                        </Button>
                                      </div>
                                    </div>
                                  ) : (
                                    <p className="text-sm text-muted-foreground text-center">
                                      Document not uploaded
                                    </p>
                                  )}
                                </CardContent>
                              </Card>
                            ))}
                          </div>
                        </TabsContent>
                        <TabsContent value="business">
                          <Card>
                            <CardContent className="pt-6">
                              <div className="space-y-4">
                                <div>
                                  <label className="text-sm font-medium">Business Address</label>
                                  <p className="text-sm text-muted-foreground mt-1">
                                    {application.businessInfo.address}
                                  </p>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                  <div>
                                    <label className="text-sm font-medium">GST Number</label>
                                    <p className="text-sm text-muted-foreground mt-1">
                                      {application.businessInfo.gstNumber}
                                    </p>
                                  </div>
                                  <div>
                                    <label className="text-sm font-medium">PAN Number</label>
                                    <p className="text-sm text-muted-foreground mt-1">
                                      {application.businessInfo.panNumber}
                                    </p>
                                  </div>
                                </div>
                                <div>
                                  <label className="text-sm font-medium">Bank Account</label>
                                  <p className="text-sm text-muted-foreground mt-1">
                                    {application.businessInfo.bankAccount}
                                  </p>
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        </TabsContent>
                        <TabsContent value="moq">
                          <Card>
                            <CardContent className="pt-6">
                              <div className="space-y-4">
                                <div>
                                  <label className="text-sm font-medium">Branding MOQ</label>
                                  <p className="text-sm text-muted-foreground mt-1">
                                    Minimum 25 pieces for custom branding
                                  </p>
                                </div>
                                <div>
                                  <label className="text-sm font-medium">Hamper MOQ</label>
                                  <p className="text-sm text-muted-foreground mt-1">
                                    Minimum 10 pieces for custom hampers
                                  </p>
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        </TabsContent>
                      </Tabs>
                      
                      <div className="flex justify-end gap-2">
                        <Button variant="outline">Request More Info</Button>
                        <Button variant="destructive">Reject</Button>
                        <Button>Approve & Assign to Me</Button>
                      </div>
                    </div>
                  </DialogContent>
                </Dialog>
                
                {application.status === 'documents_required' && (
                  <Button variant="outline" size="sm">
                    <Phone className="h-4 w-4 mr-1" />
                    Contact
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default KAMOnboarding;