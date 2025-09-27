import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Package, Users, Phone, Mail, Calendar, CheckCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { toast } from "@/hooks/use-toast";

import { getInitials, safeString, safeNumber, safeSplit, safeFilterText } from '@/utils/safe-operations';
import { safeUserDisplay, safeVendorDisplay, safeProductDisplay, safeRatingDisplay } from '@/utils/runtime-safety';
// Global E-commerce Bulk Orders - B2B/Corporate Standard
// Dedicated enterprise interface for large orders

export default function BulkOrders() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    companyName: "",
    contactPerson: "",
    email: "",
    phone: "",
    quantity: "",
    category: "",
    budget: "",
    timeline: "",
    requirements: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Quote request submitted",
      description: "Our team will contact you within 24 hours with a customized quote.",
    });
    navigate("/");
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const bulkCategories = [
    { id: "corporate-gifts", name: "Corporate Gifts", minQty: 50, description: "Branded items for employees and clients" },
    { id: "event-merchandise", name: "Event Merchandise", minQty: 100, description: "T-shirts, bags, and promotional items" },
    { id: "employee-kits", name: "Employee Welcome Kits", minQty: 25, description: "Onboarding packages for new hires" },
    { id: "client-hampers", name: "Client Hampers", minQty: 10, description: "Premium gift hampers for clients" },
    { id: "awards-trophies", name: "Awards & Trophies", minQty: 20, description: "Recognition and achievement awards" },
    { id: "custom-apparel", name: "Custom Apparel", minQty: 50, description: "Branded clothing and uniforms" }
  ];

  const benefits = [
    { icon: Package, title: "Volume Discounts", desc: "Up to 40% off on bulk quantities" },
    { icon: Users, title: "Dedicated Account Manager", desc: "Personal support throughout the process" },
    { icon: CheckCircle, title: "Quality Assurance", desc: "Pre-delivery quality checks" },
    { icon: Calendar, title: "Flexible Timeline", desc: "Custom delivery schedules" }
  ];

  return (
    <div className="container mx-auto px-4 py-6 space-y-6">
      {/* Header */}
      <div className="text-center space-y-4">
        <div className="flex items-center justify-center gap-3">
          <Package className="h-8 w-8 text-primary" />
          <h1 className="text-3xl font-bold">Bulk Orders & Corporate Gifting</h1>
        </div>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Get customized quotes for bulk orders, corporate gifts, and event merchandise. 
          Minimum 10 pieces with exclusive volume discounts.
        </p>
        <div className="flex justify-center gap-4">
          <Badge variant="secondary" className="text-sm px-4 py-2">
            Minimum 10 pieces
          </Badge>
          <Badge variant="secondary" className="text-sm px-4 py-2">
            Free design consultation
          </Badge>
          <Badge variant="secondary" className="text-sm px-4 py-2">
            24-hour quote response
          </Badge>
        </div>
      </div>

      <Tabs defaultValue="categories" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="categories">Browse Categories</TabsTrigger>
          <TabsTrigger value="quote">Request Quote</TabsTrigger>
          <TabsTrigger value="benefits">Why Choose Us</TabsTrigger>
        </TabsList>

        <TabsContent value="categories">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {bulkCategories?.map((category) => (
              <Card key={category.id} className="hover:shadow-md transition-shadow cursor-pointer group">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center justify-between">
                    {category.name}
                    <Badge variant="outline">Min {category.minQty}</Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4">{category.description}</p>
                  <Button 
                    variant="outline" 
                    className="w-full group-hover:bg-primary group-hover:text-primary-foreground"
                    onClick={() => {
                      setFormData(prev => ({ ...prev, category: category.id, quantity: category.minQty.toString() }));
                      // Switch to quote tab programmatically
                      const quoteTab = document.querySelector('[value="quote"]') as HTMLButtonElement;
                      if (quoteTab) {
                        quoteTab.click();
                      }
                    }}
                  >
                    Get Quote
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="quote">
          <Card>
            <CardHeader>
              <CardTitle>Request Custom Quote</CardTitle>
              <p className="text-muted-foreground">
                Fill out the form below and our team will contact you with a personalized quote within 24 hours.
              </p>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="companyName">Company Name *</Label>
                    <Input
                      id="companyName"
                      value={formData.companyName}
                      onChange={(e) => handleInputChange('companyName', e.target.value)}
                      placeholder="Enter your company name"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="contactPerson">Contact Person *</Label>
                    <Input
                      id="contactPerson"
                      value={formData.contactPerson}
                      onChange={(e) => handleInputChange('contactPerson', e.target.value)}
                      placeholder="Your full name"
                      required
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      placeholder="your@company.com"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number *</Label>
                    <Input
                      id="phone"
                      value={formData.phone}
                      onChange={(e) => handleInputChange('phone', e.target.value)}
                      placeholder="+91 98765 43210"
                      required
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="category">Category *</Label>
                    <Select value={formData.category} onValueChange={(value) => handleInputChange('category', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        {bulkCategories?.map((cat) => (
                          <SelectItem key={cat.id} value={cat.id}>
                            {cat.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="quantity">Quantity *</Label>
                    <Input
                      id="quantity"
                      type="number"
                      min="10"
                      value={formData.quantity}
                      onChange={(e) => handleInputChange('quantity', e.target.value)}
                      placeholder="Minimum 10 pieces"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="budget">Budget Range</Label>
                    <Select value={formData.budget} onValueChange={(value) => handleInputChange('budget', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select budget" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="under-10k">Under ₹10,000</SelectItem>
                        <SelectItem value="10k-50k">₹10,000 - ₹50,000</SelectItem>
                        <SelectItem value="50k-1l">₹50,000 - ₹1,00,000</SelectItem>
                        <SelectItem value="1l-5l">₹1,00,000 - ₹5,00,000</SelectItem>
                        <SelectItem value="above-5l">Above ₹5,00,000</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="timeline">Timeline</Label>
                  <Select value={formData.timeline} onValueChange={(value) => handleInputChange('timeline', value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="When do you need this?" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="urgent">Within 1 week (Rush charges apply)</SelectItem>
                      <SelectItem value="2-weeks">2-3 weeks</SelectItem>
                      <SelectItem value="1-month">Within 1 month</SelectItem>
                      <SelectItem value="flexible">Flexible timeline</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="requirements">Additional Requirements</Label>
                  <Textarea
                    id="requirements"
                    value={formData.requirements}
                    onChange={(e) => handleInputChange('requirements', e.target.value)}
                    placeholder="Describe your specific requirements, customization needs, branding guidelines, delivery location, etc."
                    rows={4}
                  />
                </div>

                <Button type="submit" size="lg" className="w-full">
                  <Mail className="h-4 w-4 mr-2" />
                  Request Quote
                </Button>
              </form>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="benefits">
          <div className="grid md:grid-cols-2 gap-6">
            {benefits?.map((benefit, index) => (
              <Card key={index}>
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <benefit.icon className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">{benefit.title}</h3>
                      <p className="text-muted-foreground">{benefit.desc}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card className="mt-6">
            <CardHeader>
              <CardTitle>Our Process</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-4 gap-4">
                <div className="text-center">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                    <span className="font-semibold text-primary">1</span>
                  </div>
                  <h4 className="font-medium mb-2">Submit Request</h4>
                  <p className="text-sm text-muted-foreground">Fill out the quote form with your requirements</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                    <span className="font-semibold text-primary">2</span>
                  </div>
                  <h4 className="font-medium mb-2">Consultation</h4>
                  <p className="text-sm text-muted-foreground">Our team discusses options and provides samples</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                    <span className="font-semibold text-primary">3</span>
                  </div>
                  <h4 className="font-medium mb-2">Approval</h4>
                  <p className="text-sm text-muted-foreground">Review and approve final design and quote</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                    <span className="font-semibold text-primary">4</span>
                  </div>
                  <h4 className="font-medium mb-2">Delivery</h4>
                  <p className="text-sm text-muted-foreground">Quality production and on-time delivery</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Contact Section */}
      <Card>
        <CardContent className="p-6 text-center">
          <h3 className="text-xl font-semibold mb-4">Need immediate assistance?</h3>
          <div className="flex justify-center gap-4">
            <Button variant="outline" size="lg">
              <Phone className="h-4 w-4 mr-2" />
              Call: +91-80-WYSHKIT
            </Button>
            <Button variant="outline" size="lg">
              <Mail className="h-4 w-4 mr-2" />
              Email: bulk@wyshkit.com
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}