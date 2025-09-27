import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, Download, ExternalLink, Users } from "lucide-react";

import { getInitials, safeString, safeNumber, safeSplit, safeFilterText } from '@/utils/safe-operations';
import { safeUserDisplay, safeVendorDisplay, safeProductDisplay, safeRatingDisplay } from '@/utils/runtime-safety';
// Press & Media Page
export default function Press() {
  const pressReleases = [
    {
      date: "Dec 15, 2024",
      title: "Wyshkit Raises Series A Funding to Expand Gifting Marketplace",
      summary: "Leading gifting platform secures funding to enhance vendor network and technology",
      category: "Funding"
    },
    {
      date: "Nov 28, 2024", 
      title: "Wyshkit Partners with 1000+ Local Vendors Across India",
      summary: "Platform reaches milestone of connecting customers with local gift vendors",
      category: "Partnership"
    },
    {
      date: "Oct 10, 2024",
      title: "Wyshkit Launches Same-Day Delivery in 15 Major Cities",
      summary: "Quick commerce capabilities extended to personalized gifting sector",
      category: "Product"
    }
  ];

  const mediaKit = [
    { name: "Company Logo Pack", type: "ZIP", size: "2.1 MB" },
    { name: "Product Screenshots", type: "ZIP", size: "8.4 MB" },
    { name: "Executive Photos", type: "ZIP", size: "5.2 MB" },
    { name: "Brand Guidelines", type: "PDF", size: "1.8 MB" }
  ];

  const stats = [
    { label: "Active Vendors", value: "1,000+" },
    { label: "Cities Served", value: "50+" },
    { label: "Orders Delivered", value: "100K+" },
    { label: "Customer Rating", value: "4.8/5" }
  ];

  return (
    <div className="container mx-auto px-4 py-8 space-y-8">
      <div className="text-center space-y-4">
        <h1 className="text-3xl font-bold">Press & Media</h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Latest news, press releases, and media resources about Wyshkit
        </p>
        <Button>
          <Users className="h-4 w-4 mr-2" />
          Contact Media Team
        </Button>
      </div>

      {/* Company Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats?.map((stat, index) => (
          <Card key={index} className="text-center">
            <CardContent className="p-6">
              <div className="text-2xl font-bold text-primary">{stat.value}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Press Releases */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5" />
            Latest Press Releases
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {pressReleases?.map((release, index) => (
              <div key={index} className="border-l-4 border-primary pl-6 space-y-2">
                <div className="flex items-center gap-2">
                  <Badge variant="outline">{release.category}</Badge>
                  <span className="text-sm text-muted-foreground">{release.date}</span>
                </div>
                <h3 className="font-semibold text-lg">{release.title}</h3>
                <p className="text-muted-foreground">{release.summary}</p>
                <Button variant="ghost" size="sm" className="flex items-center gap-2">
                  <ExternalLink className="h-4 w-4" />
                  Read Full Release
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Media Kit */}
      <Card>
        <CardHeader>
          <CardTitle>Media Kit</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-4">
            {mediaKit?.map((item, index) => (
              <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                <div>
                  <div className="font-medium">{item.name}</div>
                  <div className="text-sm text-muted-foreground">{item.type} • {item.size}</div>
                </div>
                <Button variant="outline" size="sm">
                  <Download className="h-4 w-4" />
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Contact Information */}
      <Card>
        <CardContent className="p-6">
          <div className="text-center space-y-4">
            <h2 className="text-2xl font-semibold">Media Inquiries</h2>
            <p className="text-muted-foreground">
              For press inquiries, interviews, or additional information
            </p>
            <div className="space-y-2">
              <p><strong>Email:</strong> press@wyshkit.com</p>
              <p><strong>Phone:</strong> +91 80 1234 5678</p>
              <p><strong>Address:</strong> Bengaluru, Karnataka, India</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}