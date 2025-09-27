import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { Store, Bell, CreditCard, FileText, Shield, Upload, Camera, HelpCircle, Phone, Mail, MapPin, LogOut } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { useAuth } from "@/contexts/AuthContext";
import { useNavigate } from "react-router-dom";

import { getInitials, safeString, safeNumber, safeSplit, safeFilterText } from '@/utils/safe-operations';
import { safeUserDisplay, safeVendorDisplay, safeProductDisplay, safeRatingDisplay } from '@/utils/runtime-safety';
// Mobile-First Account Management for B2C Gifting Marketplace
// Knowledge Base: Business profile, Bank details, Document uploads, Notification preferences, Help & support, Logout functionality
const Account = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [businessName, setBusinessName] = useState("Creative Prints Studio");
  const [contactPerson, setContactPerson] = useState("Rajesh Kumar");
  const [phone, setPhone] = useState("+91 98765 43210");
  const [email, setEmail] = useState("rajesh@creativeprintsstudio.com");
  const [address, setAddress] = useState("Shop 12, Market Complex, Sector 18, Gurgaon - 122001");
  const [gstNumber, setGstNumber] = useState("07AABCS1234A1Z5");
  const [panNumber, setPanNumber] = useState("AABCS1234A");
  const [bankAccount, setBankAccount] = useState("1234567890");
  const [ifscCode, setIfscCode] = useState("HDFC0001234");
  const [storeDescription, setStoreDescription] = useState("We specialize in custom t-shirts, mugs, and corporate gifts with premium quality printing and fast delivery.");

  // Knowledge Base: Notification preferences (B2C marketplace - no direct customer communication)
  const [notifications, setNotifications] = useState({
    newOrders: true,
    lowStock: true,
    payments: true,
    orderUpdates: true,
    promotions: false
  });

  const handleSave = () => {
    toast({
      title: "Settings saved successfully!",
      description: "Your business profile has been updated",
    });
  };

  const handleDocumentUpload = (docType: string) => {
    toast({
      title: "Document uploaded",
      description: `${docType} has been uploaded for verification`,
    });
  };

  const handleLogout = async () => {
    try {
      await logout();
      toast({
        title: "Logged out successfully",
        description: "You have been signed out of your account",
      });
      navigate("/");
    } catch (error) {
      toast({
        title: "Logout failed",
        description: "Please try again",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="p-4 pb-20 space-y-4 max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Account Settings</h1>
          <p className="text-muted-foreground">Manage your business profile and preferences</p>
        </div>
      </div>

      {/* Business Profile - Knowledge Base: Business profile information */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Store className="h-5 w-5" />
            Business Profile
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="business-name">Business Name *</Label>
              <Input
                id="business-name"
                value={businessName}
                onChange={(e) => setBusinessName(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="contact-person">Contact Person *</Label>
              <Input
                id="contact-person"
                value={contactPerson}
                onChange={(e) => setContactPerson(e.target.value)}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="phone">Phone Number *</Label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="phone"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email Address *</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="address">Business Address *</Label>
            <div className="relative">
              <MapPin className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Textarea
                id="address"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                rows={3}
                className="pl-10"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Store Description</Label>
            <Textarea
              id="description"
              placeholder="Tell customers about your business and specialties..."
              value={storeDescription}
              onChange={(e) => setStoreDescription(e.target.value)}
              rows={3}
            />
            <p className="text-xs text-muted-foreground">{storeDescription?.length}/300 characters</p>
          </div>

          <div className="space-y-2">
            <Label>Store Photos</Label>
            <div className="grid grid-cols-3 gap-3">
              <div className="aspect-square border-2 border-dashed border-gray-300 rounded-lg flex flex-col items-center justify-center hover:border-primary transition-colors cursor-pointer">
                <Camera className="h-6 w-6 text-muted-foreground mb-1" />
                <span className="text-xs text-muted-foreground">Shop Front</span>
              </div>
              <div className="aspect-square border-2 border-dashed border-gray-300 rounded-lg flex flex-col items-center justify-center hover:border-primary transition-colors cursor-pointer">
                <Upload className="h-6 w-6 text-muted-foreground mb-1" />
                <span className="text-xs text-muted-foreground">Products</span>
              </div>
              <div className="aspect-square border-2 border-dashed border-gray-300 rounded-lg flex flex-col items-center justify-center hover:border-primary transition-colors cursor-pointer">
                <Upload className="h-6 w-6 text-muted-foreground mb-1" />
                <span className="text-xs text-muted-foreground">Workshop</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Business Documents - Knowledge Base: Document uploads (GST, PAN, etc.) */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5" />
            Business Documents
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="gst">GST Number</Label>
              <div className="flex gap-2">
                <Input
                  id="gst"
                  value={gstNumber}
                  onChange={(e) => setGstNumber(e.target.value)}
                />
                <Badge className="bg-success/20 text-success">Verified</Badge>
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="pan">PAN Number</Label>
              <div className="flex gap-2">
                <Input
                  id="pan"
                  value={panNumber}
                  onChange={(e) => setPanNumber(e.target.value)}
                />
                <Badge className="bg-success/20 text-success">Verified</Badge>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="font-medium">Document Uploads</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="border rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-sm">GST Certificate</span>
                  <Badge className="bg-success/20 text-success">Verified</Badge>
                </div>
                <p className="text-xs text-muted-foreground mb-2">PDF • 1.2 MB • Valid until Mar 2025</p>
                <Button size="sm" variant="outline" onClick={() => handleDocumentUpload("GST Certificate")}>
                  Re-upload
                </Button>
              </div>
              <div className="border rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-sm">PAN Card</span>
                  <Badge className="bg-success/20 text-success">Verified</Badge>
                </div>
                <p className="text-xs text-muted-foreground mb-2">PDF • 0.8 MB • Permanent document</p>
                <Button size="sm" variant="outline" onClick={() => handleDocumentUpload("PAN Card")}>
                  Re-upload
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Bank Details - Knowledge Base: Bank account details */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CreditCard className="h-5 w-5" />
            Bank Details
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="account">Account Number</Label>
              <Input
                id="account"
                value={bankAccount}
                onChange={(e) => setBankAccount(e.target.value)}
                type="password"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="ifsc">IFSC Code</Label>
              <Input
                id="ifsc"
                value={ifscCode}
                onChange={(e) => setIfscCode(e.target.value)}
              />
            </div>
          </div>
          <div className="p-3 bg-primary/10 border border-primary/20 rounded-lg">
            <p className="text-sm font-medium text-primary">Weekly Payouts</p>
            <p className="text-xs text-primary">Payments processed every Tuesday for the previous week's sales</p>
          </div>
        </CardContent>
      </Card>

      {/* Notification Preferences - Knowledge Base: Notification preferences */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bell className="h-5 w-5" />
            Notification Preferences
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {Object.entries(notifications).map(([key, value]) => (
            <div key={key} className="flex items-center justify-between">
              <div>
                <p className="font-medium capitalize">
                  {key === 'newOrders' && 'New Orders'}
                  {key === 'lowStock' && 'Low Stock Alerts'}
                  {key === 'payments' && 'Payment Updates'}
                  {key === 'orderUpdates' && 'Order Status Updates'}
                  {key === 'promotions' && 'Promotional Tips'}
                </p>
                <p className="text-sm text-muted-foreground">
                  {key === 'newOrders' && 'Get notified when you receive new orders'}
                  {key === 'lowStock' && 'Alert when products are running low in stock'}
                  {key === 'payments' && 'Updates about payments and weekly payouts'}
                  {key === 'orderUpdates' && 'Order approval/rejection notifications via platform'}
                  {key === 'promotions' && 'Marketing tips and seasonal promotional ideas'}
                </p>
              </div>
              <Switch
                checked={value}
                onCheckedChange={(checked) => 
                  setNotifications(prev => ({ ...prev, [key]: checked }))
                }
              />
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Security - Knowledge Base: Password and security settings */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="h-5 w-5" />
            Security Settings
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>Change Password</Label>
            <div className="space-y-3">
              <Input type="password" placeholder="Current password" />
              <Input type="password" placeholder="New password" />
              <Input type="password" placeholder="Confirm new password" />
            </div>
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Two-Factor Authentication</p>
              <p className="text-sm text-muted-foreground">Add extra security to your account</p>
            </div>
            <Button variant="outline" size="sm">Enable 2FA</Button>
          </div>
        </CardContent>
      </Card>

      {/* Help & Support - Knowledge Base: Help and support links */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <HelpCircle className="h-5 w-5" />
            Help & Support
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-3">
              <h4 className="font-medium">Quick Links</h4>
              <div className="space-y-2">
                <Button variant="ghost" className="justify-start h-auto p-2 w-full">
                  <div className="text-left">
                    <p className="font-medium text-sm">Seller Guidelines</p>
                    <p className="text-xs text-muted-foreground">Learn best practices</p>
                  </div>
                </Button>
                <Button variant="ghost" className="justify-start h-auto p-2 w-full">
                  <div className="text-left">
                    <p className="font-medium text-sm">Video Tutorials</p>
                    <p className="text-xs text-muted-foreground">Step-by-step guides</p>
                  </div>
                </Button>
              </div>
            </div>
            <div className="space-y-3">
              <h4 className="font-medium">Platform Support</h4>
              <div className="space-y-2">
                <Button variant="outline" className="justify-start w-full">
                  <HelpCircle className="h-4 w-4 mr-2" />
                  Support Center
                </Button>
                <Button variant="outline" className="justify-start w-full">
                  <FileText className="h-4 w-4 mr-2" />
                  Submit Ticket
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Logout Section - Knowledge Base: How seller will logout without over-engineering */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <LogOut className="h-5 w-5" />
            Account Actions
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <p className="text-sm text-muted-foreground">
              Manage your account security and session
            </p>
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="outline" className="w-full justify-start text-destructive hover:text-destructive hover:bg-destructive/10">
                  <LogOut className="h-4 w-4 mr-2" />
                  Sign Out of Account
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Sign Out</AlertDialogTitle>
                  <AlertDialogDescription>
                    Are you sure you want to sign out? You'll need to log in again to access your seller dashboard.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction onClick={handleLogout} className="bg-destructive hover:bg-destructive">
                    Sign Out
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        </CardContent>
      </Card>

      {/* Action Buttons */}
      <div className="flex gap-3 pt-4">
        <Button variant="outline" className="flex-1">Cancel Changes</Button>
        <Button onClick={handleSave} className="flex-1">Save Changes</Button>
      </div>
    </div>
  );
};

export default Account;