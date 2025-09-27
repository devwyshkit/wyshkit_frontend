import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Plus, Search, Filter, Edit, Package, Download, Camera, Star, Users, Clock, AlertTriangle, Gift, Shield, MoreVertical } from 'lucide-react';
import { toast } from "@/hooks/use-toast";
import { BulkEditModal } from '@/components/seller/BulkEditModal';
import { StockManagementModal } from '@/components/seller/StockManagementModal';
import { ExportReportModal } from '@/components/seller/ExportReportModal';
import { CrossListingModal } from '@/components/seller/CrossListingModal';
import { VendorRewardsModal } from '@/components/seller/VendorRewardsModal';
import { ComplianceModal } from '@/components/seller/ComplianceModal';
import { EditProductModal } from "@/components/seller/EditProductModal";

import { getInitials, safeString, safeNumber, safeSplit, safeFilterText } from '@/utils/safe-operations';
import { safeUserDisplay, safeVendorDisplay, safeProductDisplay, safeRatingDisplay } from '@/utils/runtime-safety';
// Mobile-First Product Management for B2C Gifting Marketplace
// Knowledge Base: Add new product, Product grid/list, Bulk actions, Inventory tracking, Custom services setup
const Products = () => {
  const [searchQuery, setSearchQuery] = useState("");
  // CONSOLIDATED MODAL STATE - KISS Principle
  const [activeModal, setActiveModal] = useState<string | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const [productName, setProductName] = useState("");
  const [description, setDescription] = useState("");
  const [basePrice, setBasePrice] = useState("");
  const [stock, setStock] = useState("");
  const [customizationEnabled, setCustomizationEnabled] = useState(false);
  const [minQuantity, setMinQuantity] = useState([1]);

  // Knowledge Base: Product catalog with pricing, inventory, customization options
  const products = [
    {
      id: "1",
      name: "Corporate T-Shirts",
      category: "Corporate Gifts",
      price: 299,
      stock: 45,
      sold: 128,
      status: "active",
      customizable: true,
      moq: 25,
      images: 3
    },
    {
      id: "2", 
      name: "Personalized Coffee Mugs",
      category: "Custom Printing",
      price: 199,
      stock: 8,
      sold: 89,
      status: "low-stock",
      customizable: true,
      moq: 5,
      images: 4
    },
    {
      id: "3",
      name: "Birthday Hampers",
      category: "Birthday Gifts", 
      price: 799,
      stock: 22,
      sold: 34,
      status: "active",
      customizable: false,
      moq: 1,
      images: 5
    },
    {
      id: "4",
      name: "Premium Notebooks",
      category: "Stationery",
      price: 149,
      stock: 0,
      sold: 67,
      status: "out-of-stock",
      customizable: true,
      moq: 50,
      images: 2
    }
  ];

  const categories = [
    "Birthday Gifts", "Corporate Gifts", "Wedding Returns", "Festival Hampers", 
    "Custom Printing", "Electronics", "Home & Decor", "Stationery"
  ];

  const customizationTypes = [
    { id: "text", label: "Text/Message", price: 50 },
    { id: "photo", label: "Photo Upload", price: 75 },
    { id: "logo", label: "Logo/Design", price: 100 }
  ];

  // DLS COMPLIANT STATUS BADGES
  const getStatusBadge = (status: string, stock: number) => {
    if (status === "out-of-stock" || stock === 0) {
      return <Badge variant="destructive">Out of Stock</Badge>;
    }
    if (status === "low-stock" || stock < 10) {
      return <Badge className="bg-warning/10 text-warning-foreground">Low Stock</Badge>;
    }
    return <Badge className="bg-success/10 text-success-foreground">Active</Badge>;
  };

  const handleAddProduct = () => {
    if (!productName || !basePrice) {
      toast({
        title: "Missing information",
        description: "Please fill in product name and price",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Product added successfully!",
      description: "Your product is now live on Wyshkit",
    });
    
    // Reset form
    setProductName("");
    setDescription("");
    setBasePrice("");
    setStock("");
    setCustomizationEnabled(false);
    setMinQuantity([1]);
    setActiveModal(null);
  };

  const filteredProducts = products?.filter(product =>
    product.name?.toLowerCase().includes(searchQuery?.toLowerCase()) ||
    product.category?.toLowerCase().includes(searchQuery?.toLowerCase())
  );

  return (
    <div className="p-4 pb-20 space-y-4 max-w-screen-xl mx-auto">
      {/* Header - Knowledge Base: Add new product button */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Your Products</h1>
          <p className="text-muted-foreground">Manage your product catalog and inventory</p>
        </div>
        <div className="flex gap-2">
          <Button 
            onClick={() => setActiveModal('cross-listing')}
            variant="outline"
            className="flex items-center gap-2"
          >
            <Search className="h-4 w-4" />
            Cross-List
          </Button>
          <Button 
            onClick={() => setActiveModal('add-product')}
            className="flex items-center gap-2"
          >
            <Plus className="h-4 w-4" />
            Add Product
          </Button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <Card className="border">
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-semibold">{products?.length}</p>
            <p className="text-sm text-muted-foreground">Total Products</p>
          </CardContent>
        </Card>
        <Card className="border">
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-semibold">{products?.filter(p => p.status === "active").length}</p>
            <p className="text-sm text-muted-foreground">Active</p>
          </CardContent>
        </Card>
        <Card className="border">
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-semibold">{products?.filter(p => p.stock < 10).length}</p>
            <p className="text-sm text-muted-foreground">Low Stock</p>
          </CardContent>
        </Card>
        <Card className="border">
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-semibold">{products?.reduce((sum, p) => sum + p.sold, 0)}</p>
            <p className="text-sm text-muted-foreground">Total Sold</p>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filters - Knowledge Base: Product grid/list with search and filters */}
      <div className="flex gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search products..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <Button variant="outline" size="icon">
          <Filter className="h-4 w-4" />
        </Button>
      </div>

      {/* Bulk Actions - Knowledge Base: Bulk actions (edit prices, update stock) */}
      <div className="flex flex-wrap gap-2">
        <Button 
          onClick={() => setActiveModal('bulk-edit')}
          variant="outline" 
          size="sm"
          className="flex items-center gap-2"
        >
          <Edit className="h-4 w-4" />
          Bulk Edit Prices
        </Button>
        <Button 
          onClick={() => setActiveModal('stock-management')}
          variant="outline" 
          size="sm"
          className="flex items-center gap-2"
        >
          <Package className="h-4 w-4" />
          Update Stock
        </Button>
        <Button 
          onClick={() => setActiveModal('export')}
          variant="outline" 
          size="sm"
          className="flex items-center gap-2"
        >
          <Download className="h-4 w-4" />
          Export CSV
        </Button>
        <Button 
          onClick={() => setActiveModal('rewards')}
          variant="outline" 
          size="sm"
          className="flex items-center gap-2"
        >
          <Gift className="h-4 w-4" />
          Rewards
        </Button>
        <Button 
          onClick={() => setActiveModal('compliance')}
          variant="outline" 
          size="sm"
          className="flex items-center gap-2"
        >
          <Shield className="h-4 w-4" />
          Compliance
        </Button>
      </div>

      {/* Products Grid - Knowledge Base: Product grid/list with inventory tracking */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredProducts?.map((product) => (
          <Card key={product.id} className="border">
            <CardContent className="p-4">
              <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                  <h3 className="font-medium text-sm line-clamp-2 min-h-[3rem] max-h-[3rem] overflow-hidden">{product.name}</h3>
                  <p className="text-xs text-muted-foreground truncate">{product.category}</p>
                </div>
                <Button variant="ghost" size="icon" className="h-8 w-8">
                  <MoreVertical className="h-4 w-4" />
                </Button>
              </div>
              
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-primary">₹{product.price}</span>
                  {getStatusBadge(product.status, product.stock)}
                </div>
                
                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <span>Stock: {product.stock}</span>
                  <span>Sold: {product.sold}</span>
                </div>
                
                {product.customizable && (
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="text-xs">Custom</Badge>
                    <span className="text-xs text-muted-foreground">MOQ: {product.moq}</span>
                  </div>
                )}
                
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span>{product.images} images</span>
                  <div className="flex gap-2">
                    <Button 
                      size="sm" 
                      variant="outline" 
                      className="h-7 px-2"
                      onClick={() => {
                        setSelectedProduct(product);
                        setActiveModal('edit-product');
                      }}
                    >
                      <Edit className="h-3 w-3 mr-1" />
                      Edit
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Add Product Modal - Mobile-First Responsive */}
      <Dialog open={activeModal === 'add-product'} onOpenChange={() => setActiveModal(null)}>
        <DialogContent className="w-[95vw] max-w-2xl h-[85vh] max-h-[600px] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Add New Product</DialogTitle>
          </DialogHeader>
          
          <div className="space-y-4">
            {/* Basic Information */}
            <div className="space-y-3">
              <h4 className="font-medium">Basic Information</h4>
              
              <div className="space-y-2">
                <Label htmlFor="name">Product Name *</Label>
                <Input
                  id="name"
                  placeholder="e.g., Personalized Coffee Mug"
                  value={productName}
                  onChange={(e) => setProductName(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="category">Category *</Label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {categories?.map((category) => (
                    <Button key={category} variant="outline" size="sm" className="justify-start text-xs">
                      {category}
                    </Button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  placeholder="Describe your product features, materials, etc."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={3}
                />
              </div>

              <div className="space-y-2">
                <Label>Product Images * (Min 3 required)</Label>
                <div className="grid grid-cols-4 gap-2">
                  {[1, 2, 3, 4].map((index) => (
                    <button
                      key={index}
                      className="aspect-square border-2 border-dashed border-border rounded-lg flex flex-col items-center justify-center hover:border-primary transition-colors"
                    >
                      <Camera className="h-5 w-5 text-muted-foreground mb-1" />
                      <span className="text-xs text-muted-foreground">Add</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Pricing & Inventory */}
            <div className="space-y-3">
              <h4 className="font-medium">Pricing & Inventory</h4>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-2">
                  <Label htmlFor="price">Base Price *</Label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground">₹</span>
                    <Input
                      id="price"
                      placeholder="299"
                      className="pl-8"
                      value={basePrice}
                      onChange={(e) => setBasePrice(e.target.value)}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="stock">Stock Quantity</Label>
                  <Input 
                    id="stock" 
                    placeholder="50" 
                    type="number"
                    value={stock}
                    onChange={(e) => setStock(e.target.value)}
                  />
                </div>
              </div>
            </div>

            {/* Customization Options - Knowledge Base: Custom services setup (MOQ, design zones, pricing) */}
            <div className="space-y-3">
              <h4 className="font-medium">Customization Options</h4>
              
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Offer Personalization</p>
                  <p className="text-sm text-muted-foreground">Allow customers to customize this product</p>
                </div>
                <Switch
                  checked={customizationEnabled}
                  onCheckedChange={setCustomizationEnabled}
                />
              </div>

              {customizationEnabled && (
                <>
                  <div className="space-y-2">
                    <Label>Minimum Order for Custom</Label>
                    <div className="px-3">
                      <Slider
                        value={minQuantity}
                        onValueChange={setMinQuantity}
                        max={100}
                        min={1}
                        step={1}
                        className="w-full"
                      />
                      <div className="flex justify-between text-sm text-muted-foreground mt-1">
                        <span>1 piece</span>
                        <span className="font-medium">{minQuantity[0]} pieces</span>
                        <span>100 pieces</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Personalization Types</Label>
                    {customizationTypes?.map((type) => (
                      <div key={type.id} className="flex items-center justify-between p-3 border rounded-lg">
                        <div className="flex items-center gap-3">
                          <input type="checkbox" className="rounded" />
                          <span className="font-medium">{type.label}</span>
                        </div>
                        <Badge variant="outline">+₹{type.price}</Badge>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3 pt-4">
              <Button variant="outline" onClick={() => setActiveModal(null)} className="flex-1">
                Cancel
              </Button>
              <Button onClick={handleAddProduct} className="flex-1">
                Add Product
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Consolidated Modal System - KISS Principle */}
      <BulkEditModal 
        isOpen={activeModal === 'bulk-edit'}
        onClose={() => setActiveModal(null)}
        products={products}
        onBulkUpdate={() => {}}
      />

      <StockManagementModal 
        isOpen={activeModal === 'stock-management'}
        onClose={() => setActiveModal(null)}
        lowStockItems={products?.filter(p => p.stock < 10).map(p => ({
          id: p.id,
          name: p.name,
          category: p.category,
          price: p.price,
          currentStock: p.stock,
          lowStockThreshold: 10,
          lastOrderDate: new Date().toISOString(),
          averageSales: Math.floor(p.sold / 30)
        }))}
        onRestockUpdate={() => {}}
      />

      <ExportReportModal 
        isOpen={activeModal === 'export'}
        onClose={() => setActiveModal(null)}
        onExport={() => {}}
      />

      <CrossListingModal 
        isOpen={activeModal === 'cross-listing'}
        onClose={() => setActiveModal(null)}
      />

      <VendorRewardsModal 
        isOpen={activeModal === 'rewards'}
        onClose={() => setActiveModal(null)}
      />

      <ComplianceModal 
        isOpen={activeModal === 'compliance'}
        onClose={() => setActiveModal(null)}
      />

      {selectedProduct && (
        <EditProductModal
          isOpen={activeModal === 'edit-product'}
          onClose={() => {
            setActiveModal(null);
            setSelectedProduct(null);
          }}
          product={selectedProduct}
          onUpdate={() => {}}
        />
      )}
    </div>
  );
};

export default Products;