import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { AlertCircle, CheckCircle, Upload, Camera, FileText, MapPin, User, Building, CreditCard, Loader2 } from "lucide-react";
import { toast } from "@/hooks/use-toast";

import { getInitials, safeString, safeNumber, safeSplit, safeFilterText } from '@/utils/safe-operations';
import { safeUserDisplay, safeVendorDisplay, safeProductDisplay, safeRatingDisplay } from '@/utils/runtime-safety';
interface DocumentData {
  gst?: {
    number: string;
    businessName: string;
    address: string;
    status: string;
  };
  pan?: {
    number: string;
    name: string;
    dateOfBirth: string;
  };
  shopPhoto?: {
    location: string;
    coordinates: { lat: number; lng: number };
  };
}

interface VendorOnboardingModalProps {
  isOpen: boolean;
  onClose: () => void;
  onComplete: (vendorData: any) => void;
}

const VendorOnboardingModal = ({ isOpen, onClose, onComplete }: VendorOnboardingModalProps) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [documentData, setDocumentData] = useState<DocumentData>({});
  const [formData, setFormData] = useState({
    businessName: '',
    contactPerson: '',
    email: '',
    phone: '',
    address: '',
    gstNumber: '',
    panNumber: '',
    category: '',
    minOrderQuantity: '',
    deliveryTime: ''
  });

  const steps = [
    { id: 1, title: "Document Upload", description: "Upload GST & PAN documents", icon: Upload },
    { id: 2, title: "OCR Verification", description: "Auto-parse document details", icon: FileText },
    { id: 3, title: "Business Details", description: "Complete profile information", icon: Building },
    { id: 4, title: "Final Review", description: "Review and submit application", icon: CheckCircle }
  ];

  // IDFC-Style OCR Parsing (Mock Implementation)
  const handleDocumentUpload = async (file: File, docType: 'gst' | 'pan' | 'shop') => {
    setLoading(true);
    
    // Mock IDfy OCR API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    if (docType === 'gst') {
      // Mock parsed GST data
      const parsedGST = {
        number: "07AABCS1234A1Z5",
        businessName: "Creative Prints Studio",
        address: "Shop 12, Market Complex, Sector 18, Gurgaon - 122001",
        status: "Active"
      };
      
      setDocumentData(prev => ({ ...prev, gst: parsedGST }));
      setFormData(prev => ({
        ...prev,
        businessName: parsedGST.businessName,
        address: parsedGST.address,
        gstNumber: parsedGST.number
      }));
      
      toast({
        title: "GST Document Parsed Successfully!",
        description: "Business details auto-filled from document",
      });
    } else if (docType === 'pan') {
      // Mock parsed PAN data
      const parsedPAN = {
        number: "AABCS1234A",
        name: "Rajesh Kumar",
        dateOfBirth: "15/06/1985"
      };
      
      setDocumentData(prev => ({ ...prev, pan: parsedPAN }));
      setFormData(prev => ({
        ...prev,
        contactPerson: parsedPAN.name,
        panNumber: parsedPAN.number
      }));
      
      toast({
        title: "PAN Document Parsed Successfully!",
        description: "Contact person details auto-filled",
      });
    }
    
    setLoading(false);
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>, docType: 'gst' | 'pan' | 'shop') => {
    const file = event.target.files?.[0];
    if (file) {
      handleDocumentUpload(file, docType);
    }
  };

  const handleNextStep = () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePreviousStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleComplete = () => {
    const vendorData = {
      ...formData,
      documentData,
      onboardingCompleted: true,
      status: 'pending-approval',
      submittedAt: new Date()
    };
    
    onComplete(vendorData);
    
    toast({
      title: "Application Submitted Successfully!",
      description: "Your vendor account is under review. You'll hear from us within 24 hours.",
    });
    
    onClose();
  };

  const getStepProgress = () => (currentStep / steps?.length) * 100;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Building className="h-5 w-5" />
            Vendor Onboarding - IDFC Style
          </DialogTitle>
          <div className="space-y-2">
            <Progress value={getStepProgress()} className="w-full" />
            <p className="text-sm text-muted-foreground">
              Step {currentStep} of {steps?.length}: {steps[currentStep - 1]?.title}
            </p>
          </div>
        </DialogHeader>

        <div className="space-y-6">
          {/* Step Indicator */}
          <div className="flex justify-between items-center">
            {steps?.map((step) => {
              const StepIcon = step.icon;
              const isActive = currentStep === step.id;
              const isCompleted = currentStep > step.id;
              
              return (
                <div key={step.id} className="flex flex-col items-center">
                  <div className={`
                    w-12 h-12 rounded-full flex items-center justify-center border-2 transition-colors
                    ${isActive ? 'bg-primary border-primary text-primary-foreground' : 
                      isCompleted ? 'bg-success/20 border-green-500 text-success' : 
                      'bg-muted border-gray-300 text-muted-foreground'}
                  `}>
                    {isCompleted ? <CheckCircle className="h-6 w-6" /> : <StepIcon className="h-6 w-6" />}
                  </div>
                  <div className="text-center mt-2">
                    <p className="text-xs font-medium">{step.title}</p>
                    <p className="text-xs text-muted-foreground hidden sm:block">{step.description}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <Separator />

          {/* Step Content */}
          {currentStep === 1 && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Upload className="h-5 w-5" />
                  Document Upload (IDFC Style)
                </CardTitle>
                <p className="text-sm text-muted-foreground">
                  Upload your business documents. We'll use OCR to automatically extract and verify information.
                </p>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* GST Document Upload */}
                <div className="space-y-3">
                  <Label>GST Certificate *</Label>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-primary transition-colors">
                    <input
                      type="file"
                      accept=".pdf,.jpg,.jpeg,.png"
                      onChange={(e) => handleFileUpload(e, 'gst')}
                      className="hidden"
                      id="gst-upload"
                    />
                    <label htmlFor="gst-upload" className="cursor-pointer">
                      {loading ? (
                        <div className="flex items-center justify-center gap-2">
                          <Loader2 className="h-6 w-6 animate-spin" />
                          <span>Processing OCR...</span>
                        </div>
                      ) : documentData.gst ? (
                        <div className="flex items-center justify-center gap-2 text-success">
                          <CheckCircle className="h-6 w-6" />
                          <span>GST Document Processed</span>
                        </div>
                      ) : (
                        <div className="space-y-2">
                          <FileText className="h-12 w-12 mx-auto text-muted-foreground" />
                          <p className="font-medium">Upload GST Certificate</p>
                          <p className="text-sm text-muted-foreground">PDF, JPG, PNG up to 10MB</p>
                        </div>
                      )}
                    </label>
                  </div>
                  {documentData.gst && (
                    <div className="bg-success/10 border border-success/20 rounded-lg p-4">
                      <div className="flex items-center gap-2 mb-2">
                        <CheckCircle className="h-4 w-4 text-success" />
                        <span className="text-sm font-medium text-success">Auto-Extracted Information</span>
                      </div>
                      <div className="text-sm space-y-1">
                        <p><strong>GST Number:</strong> {documentData.gst.number}</p>
                        <p><strong>Business Name:</strong> {documentData.gst.businessName}</p>
                        <p><strong>Address:</strong> {documentData.gst.address}</p>
                      </div>
                    </div>
                  )}
                </div>

                {/* PAN Document Upload */}
                <div className="space-y-3">
                  <Label>PAN Card *</Label>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-primary transition-colors">
                    <input
                      type="file"
                      accept=".pdf,.jpg,.jpeg,.png"
                      onChange={(e) => handleFileUpload(e, 'pan')}
                      className="hidden"
                      id="pan-upload"
                    />
                    <label htmlFor="pan-upload" className="cursor-pointer">
                      {documentData.pan ? (
                        <div className="flex items-center justify-center gap-2 text-success">
                          <CheckCircle className="h-6 w-6" />
                          <span>PAN Document Processed</span>
                        </div>
                      ) : (
                        <div className="space-y-2">
                          <CreditCard className="h-12 w-12 mx-auto text-muted-foreground" />
                          <p className="font-medium">Upload PAN Card</p>
                          <p className="text-sm text-muted-foreground">PDF, JPG, PNG up to 10MB</p>
                        </div>
                      )}
                    </label>
                  </div>
                  {documentData.pan && (
                    <div className="bg-success/10 border border-success/20 rounded-lg p-4">
                      <div className="flex items-center gap-2 mb-2">
                        <CheckCircle className="h-4 w-4 text-success" />
                        <span className="text-sm font-medium text-success">Auto-Extracted Information</span>
                      </div>
                      <div className="text-sm space-y-1">
                        <p><strong>PAN Number:</strong> {documentData.pan.number}</p>
                        <p><strong>Name:</strong> {documentData.pan.name}</p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Shop Photo Upload */}
                <div className="space-y-3">
                  <Label>Shop Photo *</Label>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-primary transition-colors">
                    <input
                      type="file"
                      accept=".jpg,.jpeg,.png"
                      onChange={(e) => handleFileUpload(e, 'shop')}
                      className="hidden"
                      id="shop-upload"
                    />
                    <label htmlFor="shop-upload" className="cursor-pointer">
                      <div className="space-y-2">
                        <Camera className="h-12 w-12 mx-auto text-muted-foreground" />
                        <p className="font-medium">Upload Shop Photo</p>
                        <p className="text-sm text-muted-foreground">Clear photo of your business premises</p>
                      </div>
                    </label>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {currentStep === 2 && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5" />
                  OCR Verification Results
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Card className="bg-success/10 border-success/20">
                    <CardContent className="p-4">
                      <div className="flex items-center gap-2 mb-3">
                        <CheckCircle className="h-5 w-5 text-success" />
                        <span className="font-medium text-success">GST Verification</span>
                      </div>
                      {documentData.gst && (
                        <div className="space-y-2 text-sm">
                          <p><strong>Status:</strong> <Badge className="bg-success/20 text-success">Verified</Badge></p>
                          <p><strong>Business:</strong> {documentData.gst.businessName}</p>
                          <p><strong>GST Number:</strong> {documentData.gst.number}</p>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                  
                  <Card className="bg-primary/10 border-primary/20">
                    <CardContent className="p-4">
                      <div className="flex items-center gap-2 mb-3">
                        <CheckCircle className="h-5 w-5 text-primary" />
                        <span className="font-medium text-primary">PAN Verification</span>
                      </div>
                      {documentData.pan && (
                        <div className="space-y-2 text-sm">
                          <p><strong>Status:</strong> <Badge className="bg-primary/20 text-primary">Verified</Badge></p>
                          <p><strong>Name:</strong> {documentData.pan.name}</p>
                          <p><strong>PAN Number:</strong> {documentData.pan.number}</p>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </div>
                
                <div className="bg-warning/10 border border-warning/20 rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <AlertCircle className="h-4 w-4 text-warning" />
                    <span className="text-sm font-medium text-warning">Auto-Fill Complete</span>
                  </div>
                  <p className="text-sm text-warning">
                    Your business details have been automatically populated from the uploaded documents. 
                    Please review and complete any missing information in the next step.
                  </p>
                </div>
              </CardContent>
            </Card>
          )}

          {currentStep === 3 && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Building className="h-5 w-5" />
                  Complete Business Profile
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Business Name *</Label>
                    <Input
                      value={formData.businessName}
                      onChange={(e) => setFormData(prev => ({ ...prev, businessName: e.target.value }))}
                      placeholder="Auto-filled from GST"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Contact Person *</Label>
                    <Input
                      value={formData.contactPerson}
                      onChange={(e) => setFormData(prev => ({ ...prev, contactPerson: e.target.value }))}
                      placeholder="Auto-filled from PAN"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Email Address *</Label>
                    <Input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                      placeholder="business@example.com"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Phone Number *</Label>
                    <Input
                      value={formData.phone}
                      onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                      placeholder="+91 9876543210"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Business Address *</Label>
                  <Textarea
                    value={formData.address}
                    onChange={(e) => setFormData(prev => ({ ...prev, address: e.target.value }))}
                    placeholder="Auto-filled from GST certificate"
                    rows={3}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label>Business Category *</Label>
                    <select
                      className="w-full h-10 px-3 rounded-md border border-input bg-background"
                      value={formData.category}
                      onChange={(e) => setFormData(prev => ({ ...prev, category: e.target.value }))}
                    >
                      <option value="">Select Category</option>
                      <option value="corporate-gifts">Corporate Gifts</option>
                      <option value="custom-printing">Custom Printing</option>
                      <option value="electronics">Electronics</option>
                      <option value="clothing">Clothing & Apparel</option>
                      <option value="home-decor">Home & Decor</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <Label>Minimum Order Qty</Label>
                    <Input
                      value={formData.minOrderQuantity}
                      onChange={(e) => setFormData(prev => ({ ...prev, minOrderQuantity: e.target.value }))}
                      placeholder="25 pieces"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Delivery Time</Label>
                    <Input
                      value={formData.deliveryTime}
                      onChange={(e) => setFormData(prev => ({ ...prev, deliveryTime: e.target.value }))}
                      placeholder="3-5 days"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {currentStep === 4 && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5" />
                  Review & Submit
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h4 className="font-medium">Business Information</h4>
                    <div className="space-y-2 text-sm">
                      <p><strong>Name:</strong> {formData.businessName}</p>
                      <p><strong>Contact:</strong> {formData.contactPerson}</p>
                      <p><strong>Email:</strong> {formData.email}</p>
                      <p><strong>Phone:</strong> {formData.phone}</p>
                      <p><strong>Category:</strong> {formData.category}</p>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <h4 className="font-medium">Document Verification</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-success" />
                        <span>GST Certificate Verified</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-success" />
                        <span>PAN Card Verified</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-success" />
                        <span>Shop Photo Uploaded</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="bg-primary/10 border border-primary/20 rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <AlertCircle className="h-4 w-4 text-primary" />
                    <span className="text-sm font-medium text-primary">What happens next?</span>
                  </div>
                  <div className="text-sm text-primary space-y-1">
                    <p>• Your application will be reviewed within 24 hours</p>
                    <p>• You'll receive an email confirmation once approved</p>
                    <p>• You can start adding products immediately after approval</p>
                    <p>• Our team may contact you for any additional verification</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Navigation Buttons */}
          <div className="flex justify-between pt-6 border-t">
            <Button
              variant="outline"
              onClick={handlePreviousStep}
              disabled={currentStep === 1}
            >
              Previous
            </Button>
            
            {currentStep < 4 ? (
              <Button
                onClick={handleNextStep}
                disabled={currentStep === 1 && !documentData.gst && !documentData.pan}
              >
                Next Step
              </Button>
            ) : (
              <Button onClick={handleComplete}>
                Submit Application
              </Button>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export { VendorOnboardingModal };