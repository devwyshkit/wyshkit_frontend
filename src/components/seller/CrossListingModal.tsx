import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Search, Upload, CheckCircle, AlertTriangle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

import { getInitials, safeString, safeNumber, safeSplit, safeFilterText } from '@/utils/safe-operations';
import { safeUserDisplay, safeVendorDisplay, safeProductDisplay, safeRatingDisplay } from '@/utils/runtime-safety';
interface CrossListingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface Brand {
  id: string;
  name: string;
  category: string;
  verified: boolean;
  requiresAuth: boolean;
}

interface Product {
  id: string;
  name: string;
  brand: string;
  sku: string;
  price: number;
  category: string;
  compliance: string[];
}

const mockBrands: Brand[] = [
  { id: '1', name: 'Apple', category: 'Electronics', verified: true, requiresAuth: true },
  { id: '2', name: 'Nike', category: 'Apparel', verified: true, requiresAuth: true },
  { id: '3', name: 'Starbucks', category: 'Food & Beverage', verified: true, requiresAuth: false },
  { id: '4', name: 'Generic Brand', category: 'General', verified: false, requiresAuth: false }
];

const mockProducts: Product[] = [
  { id: '1', name: 'iPhone 15 Pro', brand: 'Apple', sku: 'APL-IP15P-128', price: 99900, category: 'Electronics', compliance: ['BIS', 'CE'] },
  { id: '2', name: 'Air Jordan 1', brand: 'Nike', sku: 'NKE-AJ1-BLK', price: 12000, category: 'Footwear', compliance: ['ISI'] },
  { id: '3', name: 'Coffee Mug', brand: 'Starbucks', sku: 'SBX-MUG-001', price: 800, category: 'Drinkware', compliance: ['Food Grade'] }
];

export const CrossListingModal: React.FC<CrossListingModalProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState('search');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBrand, setSelectedBrand] = useState<Brand | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [authDocuments, setAuthDocuments] = useState<File[]>([]);
  const { toast } = useToast();

  const filteredBrands = mockBrands?.filter(brand => 
    brand.name?.toLowerCase().includes(searchQuery?.toLowerCase()) ||
    brand.category?.toLowerCase().includes(searchQuery?.toLowerCase())
  );

  const filteredProducts = mockProducts?.filter(product =>
    product.name?.toLowerCase().includes(searchQuery?.toLowerCase()) ||
    product.brand?.toLowerCase().includes(searchQuery?.toLowerCase())
  );

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []);
    setAuthDocuments(prev => [...prev, ...files]);
  };

  const handleBrandAuthorization = () => {
    if (!selectedBrand || !authDocuments?.length) {
      toast({
        title: "Missing Information",
        description: "Please select a brand and upload authorization documents",
        variant: "destructive"
      });
      return;
    }

    toast({
      title: "Authorization Submitted",
      description: `Brand authorization for ${selectedBrand.name} is under review`,
    });
    
    setSelectedBrand(null);
    setAuthDocuments([]);
    setActiveTab('search');
  };

  const handleProductMapping = () => {
    if (!selectedProduct) {
      toast({
        title: "No Product Selected",
        description: "Please select a product to map",
        variant: "destructive"
      });
      return;
    }

    toast({
      title: "Product Mapped",
      description: `${selectedProduct.name} has been added to your catalog`,
    });
    
    setSelectedProduct(null);
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Cross-List Products</DialogTitle>
        </DialogHeader>

        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="search">Search Products</TabsTrigger>
            <TabsTrigger value="brands">Brand Registry</TabsTrigger>
            <TabsTrigger value="compliance">Compliance</TabsTrigger>
          </TabsList>

          <TabsContent value="search" className="space-y-4">
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search products, brands, or SKUs..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>

            <div className="grid gap-4 max-h-96 overflow-y-auto">
              {filteredProducts?.map(product => (
                <Card key={product.id} className={`cursor-pointer transition-colors ${
                  selectedProduct?.id === product.id ? 'ring-2 ring-primary' : ''
                }`} onClick={() => setSelectedProduct(product)}>
                  <CardContent className="p-4">
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <h4 className="font-semibold">{product.name}</h4>
                        <p className="text-sm text-muted-foreground">Brand: {product.brand}</p>
                        <p className="text-sm text-muted-foreground">SKU: {product.sku}</p>
                        <p className="font-medium">₹{(product.price / 100)?.toLocaleString() || 0}</p>
                      </div>
                      <div className="space-y-2">
                        <Badge variant="outline">{product.category}</Badge>
                        <div className="flex flex-wrap gap-1">
                          {product.compliance?.map(cert => (
                            <Badge key={cert} variant="secondary" className="text-xs">
                              {cert}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {selectedProduct && (
              <div className="flex justify-end space-x-2">
                <Button variant="outline" onClick={() => setSelectedProduct(null)}>
                  Clear Selection
                </Button>
                <Button onClick={handleProductMapping}>
                  Map Product to Catalog
                </Button>
              </div>
            )}
          </TabsContent>

          <TabsContent value="brands" className="space-y-4">
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search brands..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>

            <div className="grid gap-4 max-h-96 overflow-y-auto">
              {filteredBrands?.map(brand => (
                <Card key={brand.id} className={`cursor-pointer transition-colors ${
                  selectedBrand?.id === brand.id ? 'ring-2 ring-primary' : ''
                }`} onClick={() => setSelectedBrand(brand)}>
                  <CardContent className="p-4">
                    <div className="flex justify-between items-center">
                      <div>
                        <h4 className="font-semibold flex items-center gap-2">
                          {brand.name}
                          {brand.verified && <CheckCircle className="h-4 w-4 text-success" />}
                        </h4>
                        <p className="text-sm text-muted-foreground">{brand.category}</p>
                      </div>
                      <div className="space-y-1">
                        {brand.requiresAuth && (
                          <Badge variant="outline" className="text-xs">
                            <AlertTriangle className="h-3 w-3 mr-1" />
                            Auth Required
                          </Badge>
                        )}
                        {brand.verified ? (
                          <Badge variant="default">Verified</Badge>
                        ) : (
                          <Badge variant="secondary">Unverified</Badge>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {selectedBrand?.requiresAuth && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Brand Authorization - {selectedBrand.name}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="auth-docs">Upload Authorization Documents</Label>
                    <div className="mt-2 border-2 border-dashed border-muted-foreground/25 rounded-lg p-6 text-center">
                      <Upload className="mx-auto h-8 w-8 text-muted-foreground" />
                      <div className="mt-2">
                        <label htmlFor="auth-docs" className="cursor-pointer">
                          <span className="text-primary hover:text-primary/80">Click to upload</span>
                          <span className="text-muted-foreground"> or drag and drop</span>
                        </label>
                        <input
                          id="auth-docs"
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

                  {authDocuments?.length > 0 && (
                    <div>
                      <Label>Uploaded Documents</Label>
                      <div className="mt-2 space-y-1">
                        {authDocuments?.map((file, index) => (
                          <div key={index} className="flex items-center gap-2 text-sm">
                            <CheckCircle className="h-4 w-4 text-success" />
                            {file.name}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="flex justify-end space-x-2">
                    <Button variant="outline" onClick={() => {
                      setSelectedBrand(null);
                      setAuthDocuments([]);
                    }}>
                      Cancel
                    </Button>
                    <Button onClick={handleBrandAuthorization}>
                      Submit Authorization
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="compliance" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Compliance Requirements</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4">
                  <div className="p-4 border rounded-lg">
                    <h4 className="font-semibold mb-2">Electronics (BIS Certification)</h4>
                    <p className="text-sm text-muted-foreground mb-2">
                      Required for all electronic products sold in India
                    </p>
                    <Badge variant="outline">Mandatory</Badge>
                  </div>
                  
                  <div className="p-4 border rounded-lg">
                    <h4 className="font-semibold mb-2">Food Items (FSSAI License)</h4>
                    <p className="text-sm text-muted-foreground mb-2">
                      Required for all food and beverage products
                    </p>
                    <Badge variant="outline">Mandatory</Badge>
                  </div>
                  
                  <div className="p-4 border rounded-lg">
                    <h4 className="font-semibold mb-2">Textiles (ISI Mark)</h4>
                    <p className="text-sm text-muted-foreground mb-2">
                      Quality certification for textile products
                    </p>
                    <Badge variant="secondary">Recommended</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
};