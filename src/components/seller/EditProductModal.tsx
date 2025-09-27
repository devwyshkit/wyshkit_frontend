import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Upload, X, Camera, Edit, Package, Settings, DollarSign, Image } from "lucide-react";
import { toast } from "@/hooks/use-toast";

import { getInitials, safeString, safeNumber, safeSplit, safeFilterText } from '@/utils/safe-operations';
import { safeUserDisplay, safeVendorDisplay, safeProductDisplay, safeRatingDisplay } from '@/utils/runtime-safety';
interface Product {
  id: string;
  name: string;
  category: string;
  description: string;
  price: number;
  stock: number;
  images: string[];
  customizable: boolean;
  moq: number;
  variants: {
    colors: string[];
    sizes: string[];
  };
  customizationTypes: {
    text: { enabled: boolean; price: number };
    photo: { enabled: boolean; price: number };
    logo: { enabled: boolean; price: number };
  };
  status: 'active' | 'inactive' | 'out-of-stock';
}

interface EditProductModalProps {
  isOpen: boolean;
  onClose: () => void;
  product: Product | null;
  onUpdate: (updates: Partial<Product>) => void;
}

const EditProductModal = ({ isOpen, onClose, product, onUpdate }: EditProductModalProps) => {
  const [formData, setFormData] = useState<Partial<Product>>({});
  const [activeTab, setActiveTab] = useState("basic");
  const [minQuantity, setMinQuantity] = useState([1]);
  const [newImages, setNewImages] = useState<File[]>([]);

  useEffect(() => {
    if (product) {
      setFormData(product);
      setMinQuantity([product.moq || 1]);
    }
  }, [product]);

  if (!product) return null;

  const categories = [
    "Birthday Gifts", "Corporate Gifts", "Wedding Returns", "Festival Hampers",
    "Custom Printing", "Electronics", "Home & Decor", "Stationery"
  ];

  const colors = ["White", "Black", "Red", "Blue", "Green", "Yellow", "Pink", "Gray"];
  const sizes = ["S", "M", "L", "XL", "XXL"];

  const handleBasicUpdate = (field: keyof Product, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleVariantToggle = (type: 'colors' | 'sizes', item: string) => {
    setFormData(prev => {
      const currentVariants = prev.variants?.[type] || [];
      const newVariants = currentVariants.includes(item)
        ? currentVariants?.filter(v => v !== item)
        : [...currentVariants, item];
      
      return {
        ...prev,
        variants: {
          ...prev.variants,
          [type]: newVariants
        }
      };
    });
  };

  const handleCustomizationUpdate = (type: 'text' | 'photo' | 'logo', field: 'enabled' | 'price', value: boolean | number) => {
    setFormData(prev => ({
      ...prev,
      customizationTypes: {
        ...prev.customizationTypes,
        [type]: {
          ...prev.customizationTypes?.[type],
          [field]: value
        }
      }
    }));
  };

  const handleImageUpload = (files: FileList | null) => {
    if (files) {
      const fileArray = Array.from(files);
      setNewImages(prev => [...prev, ...fileArray]);
    }
  };

  const handleUpdate = () => {
    const updates = {
      ...formData,
      moq: minQuantity[0],
      updatedAt: new Date()
    };

    onUpdate(updates);
    
    toast({
      title: "Product updated successfully!",
      description: "Your changes have been saved",
    });
    
    onClose();
  };

  const isCustomizable = formData.customizable || false;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Edit className="h-5 w-5" />
            Edit Product - {product.name}
          </DialogTitle>
        </DialogHeader>

        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="basic" className="flex items-center gap-2">
              <Package className="h-4 w-4" />
              Basic
            </TabsTrigger>
            <TabsTrigger value="variants" className="flex items-center gap-2">
              <Settings className="h-4 w-4" />
              Variants
            </TabsTrigger>
            <TabsTrigger value="pricing" className="flex items-center gap-2">
              <DollarSign className="h-4 w-4" />
              Pricing
            </TabsTrigger>
            <TabsTrigger value="images" className="flex items-center gap-2">
              <Image className="h-4 w-4" />
              Images
            </TabsTrigger>
          </TabsList>

          <div className="mt-6">
            <TabsContent value="basic" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Basic Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Product Name</Label>
                      <Input
                        value={formData.name || ''}
                        onChange={(e) => handleBasicUpdate('name', e.target.value)}
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label>Category</Label>
                      <select
                        className="w-full h-10 px-3 rounded-md border border-input bg-background"
                        value={formData.category || ''}
                        onChange={(e) => handleBasicUpdate('category', e.target.value)}
                      >
                        {categories?.map(category => (
                          <option key={category} value={category}>{category}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Description</Label>
                    <Textarea
                      value={formData.description || ''}
                      onChange={(e) => handleBasicUpdate('description', e.target.value)}
                      rows={3}
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label>Price (₹)</Label>
                      <Input
                        type="number"
                        value={formData.price || ''}
                        onChange={(e) => handleBasicUpdate('price', parseFloat(e.target.value))}
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label>Stock Quantity</Label>
                      <Input
                        type="number"
                        value={formData.stock || ''}
                        onChange={(e) => handleBasicUpdate('stock', parseInt(e.target.value))}
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label>Status</Label>
                      <select
                        className="w-full h-10 px-3 rounded-md border border-input bg-background"
                        value={formData.status || 'active'}
                        onChange={(e) => handleBasicUpdate('status', e.target.value)}
                      >
                        <option value="active">Active</option>
                        <option value="inactive">Inactive</option>
                        <option value="out-of-stock">Out of Stock</option>
                      </select>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="variants" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Product Variants</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-3">
                    <Label>Available Colors</Label>
                    <div className="grid grid-cols-4 gap-2">
                      {colors?.map(color => (
                        <Button
                          key={color}
                          variant={formData.variants?.colors?.includes(color) ? "default" : "outline"}
                          size="sm"
                          onClick={() => handleVariantToggle('colors', color)}
                        >
                          {color}
                        </Button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-3">
                    <Label>Available Sizes</Label>
                    <div className="grid grid-cols-5 gap-2">
                      {sizes?.map(size => (
                        <Button
                          key={size}
                          variant={formData.variants?.sizes?.includes(size) ? "default" : "outline"}
                          size="sm"
                          onClick={() => handleVariantToggle('sizes', size)}
                        >
                          {size}
                        </Button>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="pricing" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Customization & Pricing</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Enable Customization</p>
                      <p className="text-sm text-muted-foreground">Allow customers to personalize this product</p>
                    </div>
                    <Switch
                      checked={isCustomizable}
                      onCheckedChange={(checked) => handleBasicUpdate('customizable', checked)}
                    />
                  </div>

                  {isCustomizable && (
                    <>
                      <Separator />
                      
                      <div className="space-y-3">
                        <Label>Minimum Order Quantity (MOQ)</Label>
                        <div className="px-3">
                          <Slider
                            value={minQuantity}
                            onValueChange={setMinQuantity}
                            max={100}
                            min={1}
                            step={1}
                          />
                          <div className="flex justify-between text-sm text-muted-foreground mt-1">
                            <span>1 piece</span>
                            <span className="font-medium">{minQuantity[0]} pieces</span>
                            <span>100 pieces</span>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-4">
                        <Label>Customization Options</Label>
                        
                        {['text', 'photo', 'logo'].map((type) => (
                          <Card key={type} className="p-4">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-3">
                                <Switch
                                  checked={formData.customizationTypes?.[type as keyof typeof formData.customizationTypes]?.enabled || false}
                                  onCheckedChange={(checked) => handleCustomizationUpdate(type as any, 'enabled', checked)}
                                />
                                <div>
                                  <p className="font-medium capitalize">{type} Customization</p>
                                  <p className="text-sm text-muted-foreground">
                                    {type === 'text' && 'Custom text messages and names'}
                                    {type === 'photo' && 'Customer photo uploads'}
                                    {type === 'logo' && 'Logo and design customization'}
                                  </p>
                                </div>
                              </div>
                              <div className="flex items-center gap-2">
                                <span className="text-sm">+₹</span>
                                <Input
                                  type="number"
                                  className="w-20"
                                  value={formData.customizationTypes?.[type as keyof typeof formData.customizationTypes]?.price || 0}
                                  onChange={(e) => handleCustomizationUpdate(type as any, 'price', parseInt(e.target.value) || 0)}
                                />
                              </div>
                            </div>
                          </Card>
                        ))}
                      </div>
                    </>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="images" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Product Images</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    {/* Existing images */}
                    {formData.images?.map((image, index) => (
                      <div key={index} className="relative aspect-square border rounded-lg overflow-hidden">
                        <img
                          src={image}
                          alt={`Product ${index + 1}`}
                          className="w-full h-full object-cover"
                        />
                        <Button
                          size="sm"
                          variant="destructive"
                          className="absolute top-2 right-2 h-6 w-6 p-0"
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                    
                    {/* Upload new images */}
                    <div className="aspect-square border-2 border-dashed border-outline rounded-lg flex flex-col items-center justify-center hover:border-primary transition-colors cursor-pointer">
                      <input
                        type="file"
                        multiple
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => handleImageUpload(e.target.files)}
                        id="image-upload"
                      />
                      <label htmlFor="image-upload" className="cursor-pointer text-center">
                        <Camera className="h-6 w-6 text-muted-foreground mb-2 mx-auto" />
                        <span className="text-xs text-muted-foreground">Add Image</span>
                      </label>
                    </div>
                  </div>
                  
                  <p className="text-sm text-muted-foreground">
                    Upload high-quality images. First image will be the main product image.
                  </p>
                </CardContent>
              </Card>
            </TabsContent>
          </div>
        </Tabs>

        <div className="flex gap-3 pt-6">
          <Button variant="outline" onClick={onClose} className="flex-1">
            Cancel Changes
          </Button>
          <Button onClick={handleUpdate} className="flex-1">
            Update Product
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export { EditProductModal };
