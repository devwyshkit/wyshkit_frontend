import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Layers, Image, AlertTriangle, CheckCircle } from "lucide-react";
import { useBusinessLogic } from "@/hooks/useBusinessLogic";

import { getInitials, safeString, safeNumber, safeSplit, safeFilterText } from '@/utils/safe-operations';
import { safeUserDisplay, safeVendorDisplay, safeProductDisplay, safeRatingDisplay } from '@/utils/runtime-safety';
interface CustomizationZone {
  id: string;
  name: string;
  price: number;
  maxSize: string;
  techniques: string[];
}

interface ProductCustomizationProps {
  product: {
    name: string;
    basePrice: number;
    minQuantity: number;
  };
  zones: CustomizationZone[];
  onCustomizationChange: (customization: any) => void;
}

export const ProductCustomization = ({ product, zones, onCustomizationChange }: ProductCustomizationProps) => {
  const { validateMOQ, validateDesignFile, calculatePricing } = useBusinessLogic();
  
  const [selectedZones, setSelectedZones] = useState<string[]>([]);
  const [quantity, setQuantity] = useState(product.minQuantity);
  const [uploadedFiles, setUploadedFiles] = useState<Record<string, File[]>>({});
  const [instructions, setInstructions] = useState("");
  const [validationErrors, setValidationErrors] = useState<any[]>([]);
  const [fileValidationErrors, setFileValidationErrors] = useState<Record<string, string[]>>({});
  const [addOns, setAddOns] = useState({
    giftWrap: false,
    personalMessage: false,
    expressDelivery: false
  });

  // Validate MOQ when quantity changes
  useEffect(() => {
    const moqValidation = validateMOQ(product.name, quantity, selectedZones?.length > 0);
    if (!moqValidation.isValid) {
      setValidationErrors(moqValidation.errors);
    } else {
      setValidationErrors([]);
    }
  }, [quantity, selectedZones?.length, product.name, validateMOQ]);

  const handleZoneToggle = (zoneId: string) => {
    setSelectedZones(prev => 
      prev.includes(zoneId) 
        ? prev?.filter(id => id !== zoneId)
        : [...prev, zoneId]
    );
  };

  const handleFileUpload = (zoneId: string, files: File[]) => {
    const validFiles: File[] = [];
    const errors: string[] = [];
    
    files?.forEach(file => {
      const validation = validateDesignFile(file);
      if (validation.isValid) {
        validFiles.push(file);
      } else {
        errors.push(...validation.errors?.map(e => e.message));
      }
    });
    
    setUploadedFiles(prev => ({ ...prev, [zoneId]: validFiles }));
    setFileValidationErrors(prev => ({ ...prev, [zoneId]: errors }));
  };

  const selectedZoneDetails = zones?.filter(zone => selectedZones.includes(zone.id));
  const designCost = selectedZoneDetails?.reduce((sum, zone) => sum + zone.price, 0);
  const addOnCost = Object.values(addOns).reduce((sum, enabled, index) => {
    const costs = [25, 15, 100]; // giftWrap, personalMessage, expressDelivery
    return sum + (enabled ? costs[index] : 0);
  }, 0);
  
  const totalCost = (product.basePrice * quantity) + (designCost * quantity) + addOnCost;

  const handleCustomizationUpdate = () => {
    const customization = {
      zones: selectedZones,
      files: uploadedFiles,
      instructions,
      addOns,
      quantity,
      designCost,
      totalCost
    };
    onCustomizationChange(customization);
  };

  return (
    <div className="space-y-6">
      {/* Product Summary */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span>{product.name}</span>
            <Badge variant="outline">Min {product.minQuantity} pieces</Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4">
            <Label>Quantity:</Label>
            <div className="flex items-center gap-2">
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => setQuantity(Math.max(product.minQuantity, quantity - 1))}
                disabled={quantity <= product.minQuantity}
              >
                -
              </Button>
              <span className="w-12 text-center font-medium">{quantity}</span>
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => setQuantity(quantity + 1)}
              >
                +
              </Button>
            </div>
            <div className="flex-1" />
            <div className="text-right">
              <p className="text-sm text-hsl(var(--on-surface-variant))">Base Price: ₹{product.basePrice} each</p>
              <p className="font-medium">Subtotal: ₹{(product.basePrice * quantity).toLocaleString()}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Customization Zones */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Layers className="h-5 w-5" />
            Design Zones
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {zones?.map((zone) => (
              <div
                key={zone.id}
                className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                  selectedZones.includes(zone.id)
                    ? 'border-hsl(var(--primary)) bg-hsl(var(--primary-container))'
                    : 'border-hsl(var(--outline-variant)) hover:bg-hsl(var(--surface-container))'
                }`}
                onClick={() => handleZoneToggle(zone.id)}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2">
                    <Checkbox 
                      checked={selectedZones.includes(zone.id)}
                      onChange={() => {}}
                    />
                    <div>
                      <h4 className="font-medium">{zone.name}</h4>
                      <p className="text-sm text-hsl(var(--on-surface-variant))">
                        Max size: {zone.maxSize}
                      </p>
                    </div>
                  </div>
                  <Badge variant="outline">+₹{zone.price}</Badge>
                </div>
                
                <div className="mt-2 flex flex-wrap gap-1">
                  {zone.techniques?.map((technique) => (
                    <Badge key={technique} variant="secondary" className="text-xs">
                      {technique}
                    </Badge>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {selectedZones?.length > 0 && (
            <div className="mt-4 p-4 bg-hsl(var(--surface-variant)) rounded-lg">
              <p className="font-medium mb-2">Design cost: ₹{designCost} per piece × {quantity} = ₹{(designCost * quantity).toLocaleString()}</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* File Upload for Selected Zones */}
      {selectedZones?.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Image className="h-5 w-5" />
              Upload Design Files
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Tabs defaultValue={selectedZones[0]} className="w-full">
              <TabsList className="grid w-full grid-cols-2 lg:grid-cols-4">
                {selectedZones?.map((zoneId) => {
                  const zone = zones?.find(z => z.id === zoneId);
                  return (
                    <TabsTrigger key={zoneId} value={zoneId} className="text-sm">
                      {zone?.name}
                    </TabsTrigger>
                  );
                })}
              </TabsList>
              
              {selectedZones?.map((zoneId) => {
                const zone = zones?.find(z => z.id === zoneId);
                return (
                  <TabsContent key={zoneId} value={zoneId}>
                    <div className="space-y-3">
                      <p className="text-sm text-hsl(var(--on-surface-variant))">
                        Upload design for {zone?.name} (Max size: {zone?.maxSize})
                      </p>
                      <Input
                        type="file"
                        multiple
                        accept="image/*,.ai,.psd,.pdf"
                        onChange={(e) => handleFileUpload(zoneId, Array.from(e.target.files || []))}
                        className="mb-2"
                      />
                      {uploadedFiles[zoneId] && (
                        <div className="flex flex-wrap gap-2">
                          {uploadedFiles[zoneId].map((file, index) => (
                            <Badge key={index} variant="outline">
                              {file.name}
                            </Badge>
                          ))}
                        </div>
                      )}
                    </div>
                  </TabsContent>
                );
              })}
            </Tabs>

            <div className="pt-4 border-t border-hsl(var(--outline-variant))">
              <Label htmlFor="instructions" className="text-sm font-medium">
                Special Instructions
              </Label>
              <Textarea
                id="instructions"
                placeholder="Please provide specific details about placement, size, colors, or any other requirements..."
                value={instructions}
                onChange={(e) => setInstructions(e.target.value)}
                rows={3}
                className="mt-2"
              />
              <p className="text-xs text-hsl(var(--on-surface-variant)) mt-1">
                {instructions?.length}/500 characters
              </p>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Add-ons */}
      <Card>
        <CardHeader>
          <CardTitle>Additional Services</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Checkbox 
                  checked={addOns.giftWrap}
                  onCheckedChange={(checked) => 
                    setAddOns(prev => ({ ...prev, giftWrap: checked as boolean }))
                  }
                />
                <div>
                  <Label>Gift Wrapping</Label>
                  <p className="text-sm text-hsl(var(--on-surface-variant))">
                    Professional gift wrapping for all items
                  </p>
                </div>
              </div>
              <Badge variant="outline">+₹25</Badge>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Checkbox 
                  checked={addOns.personalMessage}
                  onCheckedChange={(checked) => 
                    setAddOns(prev => ({ ...prev, personalMessage: checked as boolean }))
                  }
                />
                <div>
                  <Label>Personal Message Card</Label>
                  <p className="text-sm text-hsl(var(--on-surface-variant))">
                    Add a personalized message card
                  </p>
                </div>
              </div>
              <Badge variant="outline">+₹15</Badge>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Checkbox 
                  checked={addOns.expressDelivery}
                  onCheckedChange={(checked) => 
                    setAddOns(prev => ({ ...prev, expressDelivery: checked as boolean }))
                  }
                />
                <div>
                  <Label>Express Delivery</Label>
                  <p className="text-sm text-hsl(var(--on-surface-variant))">
                    Priority processing and faster delivery
                  </p>
                </div>
              </div>
              <Badge variant="outline">+₹100</Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Total Summary */}
      <Card>
        <CardContent className="p-6">
          <div className="space-y-3">
            <div className="flex justify-between text-sm">
              <span>Base Cost ({quantity} × ₹{product.basePrice})</span>
              <span>₹{(product.basePrice * quantity).toLocaleString()}</span>
            </div>
            
            {designCost > 0 && (
              <div className="flex justify-between text-sm">
                <span>Design Cost ({quantity} × ₹{designCost})</span>
                <span>₹{(designCost * quantity).toLocaleString()}</span>
              </div>
            )}
            
            {addOnCost > 0 && (
              <div className="flex justify-between text-sm">
                <span>Add-ons</span>
                <span>₹{addOnCost}</span>
              </div>
            )}
            
            <div className="border-t border-hsl(var(--outline-variant)) pt-3">
              <div className="flex justify-between font-bold text-lg">
                <span>Total Cost</span>
                <span>₹{totalCost.toLocaleString()}</span>
              </div>
            </div>
            
            <Button 
              className="w-full mt-4" 
              size="lg"
              onClick={handleCustomizationUpdate}
              disabled={selectedZones?.length === 0}
            >
              Add to Cart - ₹{totalCost.toLocaleString()}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};