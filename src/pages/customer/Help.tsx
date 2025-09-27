import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { getInitials, safeString, safeNumber, safeSplit, safeFilterText } from '@/utils/safe-operations';
import { safeUserDisplay, safeVendorDisplay, safeProductDisplay, safeRatingDisplay } from '@/utils/runtime-safety';
import { 
  ArrowLeft, 
  Search, 
  Package, 
  X, 
  RotateCcw, 
  CreditCard, 
  MessageSquare, 
  Mail, 
  Phone, 
  ChevronRight
} from "lucide-react";

export default function Help() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");

  const quickHelp = [
    { icon: Package, label: "Track Order", action: () => navigate("/orders") },
    { icon: X, label: "Cancel Order", action: () => {} },
    { icon: RotateCcw, label: "Return Item", action: () => {} },
    { icon: CreditCard, label: "Refund Status", action: () => {} }
  ];

  const commonTopics = [
    "How to track my order?",
    "Custom order preview taking too long", 
    "How to return damaged items?",
    "Payment failed but amount debited",
    "Change delivery address"
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="sticky top-0 z-10 bg-background border-b border-border/50 p-4">
        <div className="flex items-center gap-3 mb-4">
          <Button 
            variant="ghost" 
            size="icon"
            onClick={() => navigate(-1)}
            className="h-10 w-10"
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <h1 className="text-lg font-semibold">Help & Support</h1>
        </div>

        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search help topics..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 pr-4 h-10 bg-muted/50 border-0 rounded-xl"
          />
        </div>
      </div>

      <div className="p-4 space-y-6">
        {/* Quick Help */}
        <div className="grid grid-cols-2 gap-3">
          {quickHelp?.map((item) => (
            <Card 
              key={item.label}
              className="cursor-pointer hover:shadow-md transition-shadow"
              onClick={item.action}
            >
              <CardContent className="p-4 text-center">
                <item.icon className="h-8 w-8 mx-auto mb-2 text-primary" />
                <h3 className="font-medium text-sm">{item.label}</h3>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Common Topics */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Common Topics</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {commonTopics?.map((topic) => (
              <div 
                key={topic}
                className="flex items-center justify-between p-3 border border-border/50 rounded-lg cursor-pointer hover:bg-muted/50"
              >
                <span className="text-sm">{topic}</span>
                <ChevronRight className="h-4 w-4 text-muted-foreground" />
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Contact Options */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Still need help?</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button variant="outline" className="w-full justify-start">
              <MessageSquare className="h-4 w-4 mr-2" />
              Chat with us • Available 9 AM - 9 PM
            </Button>
            <Button variant="outline" className="w-full justify-start">
              <Mail className="h-4 w-4 mr-2" />
              Email support • Response within 24 hours
            </Button>
            <Button variant="outline" className="w-full justify-start">
              <Phone className="h-4 w-4 mr-2" />
              Call us • +91-80-WYSHKIT (Mon-Sat)
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}