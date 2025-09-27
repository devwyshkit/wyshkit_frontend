import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { getInitials, safeString, safeNumber, safeSplit, safeFilterText } from '@/utils/safe-operations';
import { safeUserDisplay, safeVendorDisplay, safeProductDisplay, safeRatingDisplay } from '@/utils/runtime-safety';
import { 
  BusinessActionBar,
  BusinessSectionHeader,
  BusinessGrid
} from '@/components/ui/unified-business-system';
import { 
  Store, 
  CheckCircle, 
  Clock, 
  Upload,
  ArrowRight,
  ArrowLeft,
  Building,
  User,
  FileText,
  Settings,
  Package,
  BarChart3
} from 'lucide-react';

// Seller Onboarding Page - New seller setup and configuration
const SellerOnboarding = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [formData, setFormData] = useState({
    // Business Setup
    businessName: '',
    businessType: '',
    category: '',
    description: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    
    // Contact Information
    contactName: '',
    email: '',
    phone: '',
    
    // Business Documents
    gstNumber: '',
    panNumber: '',
    bankAccount: '',
    ifscCode: '',
    
    // Store Configuration
    storeName: '',
    storeDescription: '',
    logo: '',
    banner: '',
    
    // Product Information
    productCategories: [],
    expectedProducts: '',
    pricingStrategy: '',
    
    // Shipping & Returns
    shippingPolicy: '',
    returnPolicy: '',
    processingTime: ''
  });

  const steps = [
    { id: 1, title: 'Business Info', icon: Building, description: 'Basic business information' },
    { id: 2, title: 'Contact Details', icon: User, description: 'Contact information' },
    { id: 3, title: 'Documents', icon: FileText, description: 'Business documents' },
    { id: 4, title: 'Store Setup', icon: Store, description: 'Store configuration' },
    { id: 5, title: 'Products', icon: Package, description: 'Product information' },
    { id: 6, title: 'Policies', icon: Settings, description: 'Shipping & returns' }
  ];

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

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleNext = () => {
    if (currentStep < 6) {
      setCompletedSteps(prev => [...prev, currentStep]);
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleStepClick = (stepId: number) => {
    if (completedSteps.includes(stepId - 1) || stepId === 1) {
      setCurrentStep(stepId);
    }
  };

  const handleComplete = () => {
    console.log('Completing seller onboarding:', formData);
    // Handle completion
  };

  const getProgress = () => {
    return (completedSteps?.length / 6) * 100;
  };

  const renderStep1 = () => (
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

  const renderStep2 = () => (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold">Contact Information</h2>
        <p className="text-muted-foreground">How can we reach you?</p>
      </div>
      
      <div className="space-y-2">
        <Label htmlFor="contactName">Contact Person Name *</Label>
        <Input
          id="contactName"
          value={formData.contactName}
          onChange={(e) => handleInputChange('contactName', e.target.value)}
          placeholder="Enter contact person name"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="email">Email Address *</Label>
        <Input
          id="email"
          type="email"
          value={formData.email}
          onChange={(e) => handleInputChange('email', e.target.value)}
          placeholder="Enter email address"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="phone">Phone Number *</Label>
        <Input
          id="phone"
          value={formData.phone}
          onChange={(e) => handleInputChange('phone', e.target.value)}
          placeholder="Enter phone number"
        />
      </div>
    </div>
  );

  const renderStep3 = () => (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold">Business Documents</h2>
        <p className="text-muted-foreground">Upload your business documents</p>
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
          {[
            { title: 'GST Certificate', description: 'PDF, JPG, PNG up to 5MB' },
            { title: 'PAN Card', description: 'PDF, JPG, PNG up to 5MB' },
            { title: 'Bank Statement', description: 'PDF, JPG, PNG up to 5MB' },
            { title: 'Business License', description: 'PDF, JPG, PNG up to 5MB' }
          ].map((doc, index) => (
            <div key={index} className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-6 text-center">
              <Upload className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
              <p className="text-sm font-medium">{doc.title}</p>
              <p className="text-xs text-muted-foreground">{doc.description}</p>
              <Button variant="outline" size="sm" className="mt-2">
                Upload File
              </Button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderStep4 = () => (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold">Store Setup</h2>
        <p className="text-muted-foreground">Configure your online store</p>
      </div>
      
      <div className="space-y-2">
        <Label htmlFor="storeName">Store Name *</Label>
        <Input
          id="storeName"
          value={formData.storeName}
          onChange={(e) => handleInputChange('storeName', e.target.value)}
          placeholder="Enter your store name"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="storeDescription">Store Description *</Label>
        <Textarea
          id="storeDescription"
          value={formData.storeDescription}
          onChange={(e) => handleInputChange('storeDescription', e.target.value)}
          placeholder="Describe your store and what makes it special"
          rows={4}
        />
      </div>

      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Store Branding</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-6 text-center">
            <Upload className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
            <p className="text-sm font-medium">Store Logo</p>
            <p className="text-xs text-muted-foreground">PNG, JPG up to 2MB</p>
            <Button variant="outline" size="sm" className="mt-2">
              Upload Logo
            </Button>
          </div>
          <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-6 text-center">
            <Upload className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
            <p className="text-sm font-medium">Store Banner</p>
            <p className="text-xs text-muted-foreground">PNG, JPG up to 5MB</p>
            <Button variant="outline" size="sm" className="mt-2">
              Upload Banner
            </Button>
          </div>
        </div>
      </div>
    </div>
  );

  const renderStep5 = () => (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold">Product Information</h2>
        <p className="text-muted-foreground">Tell us about your products</p>
      </div>
      
      <div className="space-y-2">
        <Label htmlFor="expectedProducts">Expected Number of Products</Label>
        <select 
          className="w-full p-2 border rounded-md"
          value={formData.expectedProducts}
          onChange={(e) => handleInputChange('expectedProducts', e.target.value)}
        >
          <option value="">Select range</option>
          <option value="1-10">1-10 products</option>
          <option value="10-50">10-50 products</option>
          <option value="50-100">50-100 products</option>
          <option value="100-500">100-500 products</option>
          <option value="500+">500+ products</option>
        </select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="pricingStrategy">Pricing Strategy</Label>
        <select 
          className="w-full p-2 border rounded-md"
          value={formData.pricingStrategy}
          onChange={(e) => handleInputChange('pricingStrategy', e.target.value)}
        >
          <option value="">Select strategy</option>
          <option value="competitive">Competitive Pricing</option>
          <option value="premium">Premium Pricing</option>
          <option value="value">Value Pricing</option>
          <option value="dynamic">Dynamic Pricing</option>
        </select>
      </div>

      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Product Categories</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
          {categories?.map(category => (
            <label key={category} className="flex items-center space-x-2">
              <input
                type="checkbox"
                className="rounded"
                onChange={(e) => {
                  if (e.target.checked) {
                    setFormData(prev => ({
                      ...prev,
                      productCategories: [...prev.productCategories, category]
                    }));
                  } else {
                    setFormData(prev => ({
                      ...prev,
                      productCategories: prev.productCategories?.filter(c => c !== category)
                    }));
                  }
                }}
              />
              <span className="text-sm">{category}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );

  const renderStep6 = () => (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold">Shipping & Return Policies</h2>
        <p className="text-muted-foreground">Set up your policies</p>
      </div>
      
      <div className="space-y-2">
        <Label htmlFor="processingTime">Order Processing Time *</Label>
        <select 
          className="w-full p-2 border rounded-md"
          value={formData.processingTime}
          onChange={(e) => handleInputChange('processingTime', e.target.value)}
        >
          <option value="">Select processing time</option>
          <option value="1">1 day</option>
          <option value="2">2 days</option>
          <option value="3">3 days</option>
          <option value="5">5 days</option>
          <option value="7">7 days</option>
        </select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="shippingPolicy">Shipping Policy *</Label>
        <Textarea
          id="shippingPolicy"
          value={formData.shippingPolicy}
          onChange={(e) => handleInputChange('shippingPolicy', e.target.value)}
          placeholder="Describe your shipping policy, delivery times, and shipping costs"
          rows={4}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="returnPolicy">Return Policy *</Label>
        <Textarea
          id="returnPolicy"
          value={formData.returnPolicy}
          onChange={(e) => handleInputChange('returnPolicy', e.target.value)}
          placeholder="Describe your return policy, return window, and conditions"
          rows={4}
        />
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <BusinessActionBar
          title="Seller Onboarding"
          subtitle="Set up your seller account and start selling"
          actions={
            <div className="flex items-center gap-2">
              <Badge variant="outline">
                Step {currentStep} of 6
              </Badge>
              <div className="w-32">
                <Progress value={getProgress()} className="h-2" />
              </div>
            </div>
          }
        />

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Steps Sidebar */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle>Onboarding Steps</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {steps?.map((step) => (
                  <div
                    key={step.id}
                    className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer transition-colors ${
                      currentStep === step.id
                        ? 'bg-primary text-primary-foreground'
                        : completedSteps.includes(step.id)
                        ? 'bg-success/10 text-success'
                        : 'hover:bg-muted'
                    }`}
                    onClick={() => handleStepClick(step.id)}
                  >
                    <step.icon className="h-5 w-5" />
                    <div>
                      <p className="font-medium">{step.title}</p>
                      <p className="text-xs opacity-75">{step.description}</p>
                    </div>
                    {completedSteps.includes(step.id) && (
                      <CheckCircle className="h-4 w-4 ml-auto" />
                    )}
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <Card>
              <CardContent className="p-6">
                {currentStep === 1 && renderStep1()}
                {currentStep === 2 && renderStep2()}
                {currentStep === 3 && renderStep3()}
                {currentStep === 4 && renderStep4()}
                {currentStep === 5 && renderStep5()}
                {currentStep === 6 && renderStep6()}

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
                  
                  {currentStep < 6 ? (
                    <Button onClick={handleNext} className="flex items-center gap-2">
                      Next
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  ) : (
                    <Button onClick={handleComplete} className="flex items-center gap-2">
                      Complete Setup
                      <CheckCircle className="h-4 w-4" />
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SellerOnboarding;
