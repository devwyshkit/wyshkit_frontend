import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { getInitials, safeString, safeNumber, safeSplit, safeFilterText } from '@/utils/safe-operations';
import { safeUserDisplay, safeVendorDisplay, safeProductDisplay, safeRatingDisplay } from '@/utils/runtime-safety';
import { 
  Store, 
  CheckCircle, 
  Star, 
  Users, 
  TrendingUp, 
  Shield, 
  Clock,
  FileText,
  Upload,
  MapPin,
  Phone,
  Mail,
  Building,
  CreditCard,
  ArrowRight,
  ArrowLeft
} from 'lucide-react';

// Become Vendor Page - Customer-facing vendor registration
const BecomeVendor = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    // Personal Information
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    
    // Business Information
    businessName: '',
    businessType: '',
    category: '',
    description: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    
    // Business Documents
    gstNumber: '',
    panNumber: '',
    bankAccount: '',
    ifscCode: '',
    
    // Additional Information
    experience: '',
    website: '',
    socialMedia: '',
    expectedMonthlySales: '',
    productCategories: []
  });

  const businessTypes = [
    'Individual',
    'Partnership',
    'Private Limited',
    'Public Limited',
    'LLP',
    'Sole Proprietorship'
  ];

  const categories = [
    'Electronics',
    'Fashion & Apparel',
    'Home & Garden',
    'Health & Beauty',
    'Sports & Fitness',
    'Books & Media',
    'Automotive',
    'Food & Beverages',
    'Gifts & Crafts',
    'Jewelry & Accessories'
  ];

  const benefits = [
    {
      icon: Store,
      title: 'Your Own Store',
      description: 'Create and customize your own online store on WyshKit'
    },
    {
      icon: TrendingUp,
      title: 'Grow Your Business',
      description: 'Access to millions of customers and advanced analytics'
    },
    {
      icon: Shield,
      title: 'Secure Payments',
      description: 'Safe and secure payment processing with quick settlements'
    },
    {
      icon: Users,
      title: 'Dedicated Support',
      description: 'Get dedicated KAM support for your business growth'
    }
  ];

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleNext = () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = () => {
    console.log('Submitting vendor application:', formData);
    // Handle form submission
  };

  const renderStep1 = () => (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold">Personal Information</h2>
        <p className="text-muted-foreground">Tell us about yourself</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="firstName">First Name *</Label>
          <Input
            id="firstName"
            value={formData.firstName}
            onChange={(e) => handleInputChange('firstName', e.target.value)}
            placeholder="Enter your first name"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="lastName">Last Name *</Label>
          <Input
            id="lastName"
            value={formData.lastName}
            onChange={(e) => handleInputChange('lastName', e.target.value)}
            placeholder="Enter your last name"
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="email">Email Address *</Label>
        <Input
          id="email"
          type="email"
          value={formData.email}
          onChange={(e) => handleInputChange('email', e.target.value)}
          placeholder="Enter your email address"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="phone">Phone Number *</Label>
        <Input
          id="phone"
          value={formData.phone}
          onChange={(e) => handleInputChange('phone', e.target.value)}
          placeholder="Enter your phone number"
        />
      </div>
    </div>
  );

  const renderStep2 = () => (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold">Business Information</h2>
        <p className="text-muted-foreground">Tell us about your business</p>
      </div>
      
      <div className="space-y-2">
        <Label htmlFor="businessName">Business Name *</Label>
        <Input
          id="businessName"
          value={formData.businessName}
          onChange={(e) => handleInputChange('businessName', e.target.value)}
          placeholder="Enter your business name"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="businessType">Business Type *</Label>
          <select 
            className="w-full p-2 border rounded-md"
            value={formData.businessType}
            onChange={(e) => handleInputChange('businessType', e.target.value)}
          >
            <option value="">Select business type</option>
            {businessTypes?.map(type => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="category">Category *</Label>
          <select 
            className="w-full p-2 border rounded-md"
            value={formData.category}
            onChange={(e) => handleInputChange('category', e.target.value)}
          >
            <option value="">Select category</option>
            {categories?.map(category => (
              <option key={category} value={category}>{category}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">Business Description *</Label>
        <Textarea
          id="description"
          value={formData.description}
          onChange={(e) => handleInputChange('description', e.target.value)}
          placeholder="Describe your business and products"
          rows={4}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="address">Business Address *</Label>
        <Textarea
          id="address"
          value={formData.address}
          onChange={(e) => handleInputChange('address', e.target.value)}
          placeholder="Enter your business address"
          rows={3}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="space-y-2">
          <Label htmlFor="city">City *</Label>
          <Input
            id="city"
            value={formData.city}
            onChange={(e) => handleInputChange('city', e.target.value)}
            placeholder="Enter city"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="state">State *</Label>
          <Input
            id="state"
            value={formData.state}
            onChange={(e) => handleInputChange('state', e.target.value)}
            placeholder="Enter state"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="pincode">Pincode *</Label>
          <Input
            id="pincode"
            value={formData.pincode}
            onChange={(e) => handleInputChange('pincode', e.target.value)}
            placeholder="Enter pincode"
          />
        </div>
      </div>
    </div>
  );

  const renderStep3 = () => (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold">Business Documents</h2>
        <p className="text-muted-foreground">Provide your business documents</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="gstNumber">GST Number *</Label>
          <Input
            id="gstNumber"
            value={formData.gstNumber}
            onChange={(e) => handleInputChange('gstNumber', e.target.value)}
            placeholder="Enter GST number"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="panNumber">PAN Number *</Label>
          <Input
            id="panNumber"
            value={formData.panNumber}
            onChange={(e) => handleInputChange('panNumber', e.target.value)}
            placeholder="Enter PAN number"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="bankAccount">Bank Account Number *</Label>
          <Input
            id="bankAccount"
            value={formData.bankAccount}
            onChange={(e) => handleInputChange('bankAccount', e.target.value)}
            placeholder="Enter bank account number"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="ifscCode">IFSC Code *</Label>
          <Input
            id="ifscCode"
            value={formData.ifscCode}
            onChange={(e) => handleInputChange('ifscCode', e.target.value)}
            placeholder="Enter IFSC code"
          />
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Upload Documents</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-6 text-center">
            <Upload className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
            <p className="text-sm font-medium">GST Certificate</p>
            <p className="text-xs text-muted-foreground">PDF, JPG, PNG up to 5MB</p>
            <Button variant="outline" size="sm" className="mt-2">
              Upload File
            </Button>
          </div>
          <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-6 text-center">
            <Upload className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
            <p className="text-sm font-medium">PAN Card</p>
            <p className="text-xs text-muted-foreground">PDF, JPG, PNG up to 5MB</p>
            <Button variant="outline" size="sm" className="mt-2">
              Upload File
            </Button>
          </div>
          <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-6 text-center">
            <Upload className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
            <p className="text-sm font-medium">Bank Statement</p>
            <p className="text-xs text-muted-foreground">PDF, JPG, PNG up to 5MB</p>
            <Button variant="outline" size="sm" className="mt-2">
              Upload File
            </Button>
          </div>
          <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-6 text-center">
            <Upload className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
            <p className="text-sm font-medium">Business Photo</p>
            <p className="text-xs text-muted-foreground">PDF, JPG, PNG up to 5MB</p>
            <Button variant="outline" size="sm" className="mt-2">
              Upload File
            </Button>
          </div>
        </div>
      </div>
    </div>
  );

  const renderStep4 = () => (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold">Additional Information</h2>
        <p className="text-muted-foreground">Help us understand your business better</p>
      </div>
      
      <div className="space-y-2">
        <Label htmlFor="experience">Business Experience</Label>
        <select 
          className="w-full p-2 border rounded-md"
          value={formData.experience}
          onChange={(e) => handleInputChange('experience', e.target.value)}
        >
          <option value="">Select experience</option>
          <option value="0-1">0-1 years</option>
          <option value="1-3">1-3 years</option>
          <option value="3-5">3-5 years</option>
          <option value="5-10">5-10 years</option>
          <option value="10+">10+ years</option>
        </select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="website">Website (Optional)</Label>
        <Input
          id="website"
          value={formData.website}
          onChange={(e) => handleInputChange('website', e.target.value)}
          placeholder="Enter your website URL"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="socialMedia">Social Media (Optional)</Label>
        <Input
          id="socialMedia"
          value={formData.socialMedia}
          onChange={(e) => handleInputChange('socialMedia', e.target.value)}
          placeholder="Enter your social media handles"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="expectedMonthlySales">Expected Monthly Sales</Label>
        <select 
          className="w-full p-2 border rounded-md"
          value={formData.expectedMonthlySales}
          onChange={(e) => handleInputChange('expectedMonthlySales', e.target.value)}
        >
          <option value="">Select expected sales</option>
          <option value="0-1L">₹0 - ₹1 Lakh</option>
          <option value="1-5L">₹1 - ₹5 Lakhs</option>
          <option value="5-10L">₹5 - ₹10 Lakhs</option>
          <option value="10-25L">₹10 - ₹25 Lakhs</option>
          <option value="25L+">₹25 Lakhs+</option>
        </select>
      </div>

      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Review Your Application</h3>
        <div className="bg-muted p-4 rounded-lg space-y-2">
          <p><strong>Name:</strong> {formData.firstName} {formData.lastName}</p>
          <p><strong>Business:</strong> {formData.businessName}</p>
          <p><strong>Category:</strong> {formData.category}</p>
          <p><strong>Email:</strong> {formData.email}</p>
          <p><strong>Phone:</strong> {formData.phone}</p>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto p-4 space-y-8">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold">Become a Vendor</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Join thousands of successful vendors on WyshKit and grow your business with us
          </p>
        </div>

        {/* Benefits */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits?.map((benefit, index) => (
            <Card key={index} className="text-center">
              <CardContent className="pt-6">
                <benefit.icon className="h-12 w-12 mx-auto mb-4 text-primary" />
                <h3 className="font-semibold mb-2">{benefit.title}</h3>
                <p className="text-sm text-muted-foreground">{benefit.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Application Form */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Vendor Application</CardTitle>
              <Badge variant="outline">Step {currentStep} of 4</Badge>
            </div>
            <div className="flex space-x-2">
              {[1, 2, 3, 4].map((step) => (
                <div
                  key={step}
                  className={`h-2 flex-1 rounded ${
                    step <= currentStep ? 'bg-primary' : 'bg-muted'
                  }`}
                />
              ))}
            </div>
          </CardHeader>
          <CardContent>
            {currentStep === 1 && renderStep1()}
            {currentStep === 2 && renderStep2()}
            {currentStep === 3 && renderStep3()}
            {currentStep === 4 && renderStep4()}

            <div className="flex justify-between mt-8">
              <Button
                variant="outline"
                onClick={handlePrevious}
                disabled={currentStep === 1}
                className="flex items-center gap-2"
              >
                <ArrowLeft className="h-4 w-4" />
                Previous
              </Button>
              
              {currentStep < 4 ? (
                <Button onClick={handleNext} className="flex items-center gap-2">
                  Next
                  <ArrowRight className="h-4 w-4" />
                </Button>
              ) : (
                <Button onClick={handleSubmit} className="flex items-center gap-2">
                  Submit Application
                  <CheckCircle className="h-4 w-4" />
                </Button>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Process Timeline */}
        <Card>
          <CardHeader>
            <CardTitle>Application Process</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="flex-shrink-0 w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white text-sm font-semibold">
                  1
                </div>
                <div>
                  <h4 className="font-semibold">Submit Application</h4>
                  <p className="text-sm text-muted-foreground">Complete the application form with all required details</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex-shrink-0 w-8 h-8 bg-muted rounded-full flex items-center justify-center text-muted-foreground text-sm font-semibold">
                  2
                </div>
                <div>
                  <h4 className="font-semibold">Document Verification</h4>
                  <p className="text-sm text-muted-foreground">Our team will verify your documents and business details</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex-shrink-0 w-8 h-8 bg-muted rounded-full flex items-center justify-center text-muted-foreground text-sm font-semibold">
                  3
                </div>
                <div>
                  <h4 className="font-semibold">KAM Assignment</h4>
                  <p className="text-sm text-muted-foreground">A dedicated KAM will be assigned to help you get started</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex-shrink-0 w-8 h-8 bg-muted rounded-full flex items-center justify-center text-muted-foreground text-sm font-semibold">
                  4
                </div>
                <div>
                  <h4 className="font-semibold">Go Live</h4>
                  <p className="text-sm text-muted-foreground">Start selling and growing your business on WyshKit</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default BecomeVendor;
