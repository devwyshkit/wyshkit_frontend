import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Handshake, Building, Users, TrendingUp, Mail, Phone } from "lucide-react";

import { getInitials, safeString, safeNumber, safeSplit, safeFilterText } from '@/utils/safe-operations';
import { safeUserDisplay, safeVendorDisplay, safeProductDisplay, safeRatingDisplay } from '@/utils/runtime-safety';
// Partnerships Page - Business Development Information
export default function Partnerships() {
  const partnershipTypes = [
    {
      title: "Vendor Partnership",
      description: "Join our marketplace and reach thousands of customers",
      icon: Building,
      benefits: ["0% commission first 3 months", "Marketing support", "Training provided"],
      cta: "Apply Now"
    },
    {
      title: "Corporate Partnership", 
      description: "Bulk gifting solutions for enterprises",
      icon: Users,
      benefits: ["Dedicated account manager", "Custom pricing", "Invoice billing"],
      cta: "Contact Sales"
    },
    {
      title: "Affiliate Partnership",
      description: "Earn commissions by referring customers",
      icon: TrendingUp,
      benefits: ["Up to 5% commission", "Marketing materials", "Real-time tracking"],
      cta: "Join Program"
    }
  ];

  return (
    <div className="container mx-auto px-4 py-8 space-y-8">
      <div className="text-center space-y-4">
        <div className="flex items-center justify-center gap-2 mb-4">
          <Handshake className="h-8 w-8 text-primary" />
          <h1 className="text-3xl font-bold">Partner with Wyshkit</h1>
        </div>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Join India's fastest-growing gifting marketplace and grow your business with us
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {partnershipTypes?.map((partnership, index) => (
          <Card key={index} className="text-center hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="mx-auto w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <partnership.icon className="h-6 w-6 text-primary" />
              </div>
              <CardTitle>{partnership.title}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground">{partnership.description}</p>
              
              <div className="space-y-2">
                {partnership.benefits?.map((benefit, benefitIndex) => (
                  <Badge key={benefitIndex} variant="secondary" className="block">
                    {benefit}
                  </Badge>
                ))}
              </div>
              
              <Button className="w-full">{partnership.cta}</Button>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardContent className="p-6">
          <div className="text-center space-y-4">
            <h2 className="text-2xl font-semibold">Ready to Partner?</h2>
            <p className="text-muted-foreground">
              Get in touch with our partnership team to explore opportunities
            </p>
            <div className="flex justify-center gap-4">
              <Button variant="outline" className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                partnerships@wyshkit.com
              </Button>
              <Button variant="outline" className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                +91 80 1234 5678
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}