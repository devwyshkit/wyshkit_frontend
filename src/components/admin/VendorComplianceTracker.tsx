import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { AlertTriangle, CheckCircle, Clock, Shield, Search, Filter, Download } from 'lucide-react';

import { getInitials, safeString, safeNumber, safeSplit, safeFilterText } from '@/utils/safe-operations';
import { safeUserDisplay, safeVendorDisplay, safeProductDisplay, safeRatingDisplay } from '@/utils/runtime-safety';
interface VendorCompliance {
  id: string;
  vendorName: string;
  businessName: string;
  category: string;
  complianceScore: number;
  certificates: {
    type: string;
    status: 'valid' | 'expiring' | 'expired' | 'pending';
    expiryDate: Date;
  }[];
  lastAudit: Date;
  riskLevel: 'low' | 'medium' | 'high';
  revenue: number;
}

const mockVendorCompliance: VendorCompliance[] = [
  {
    id: '1',
    vendorName: 'TechCrafts Studio',
    businessName: 'TechCrafts Private Limited',
    category: 'Electronics',
    complianceScore: 92,
    certificates: [
      { type: 'BIS', status: 'valid', expiryDate: new Date('2025-06-15') },
      { type: 'CE', status: 'valid', expiryDate: new Date('2025-03-20') }
    ],
    lastAudit: new Date('2024-10-15'),
    riskLevel: 'low',
    revenue: 250000
  },
  {
    id: '2',
    vendorName: 'Gourmet Hampers',
    businessName: 'Gourmet Foods India',
    category: 'Food & Beverages',
    complianceScore: 75,
    certificates: [
      { type: 'FSSAI', status: 'expiring', expiryDate: new Date('2024-12-31') },
      { type: 'Organic', status: 'valid', expiryDate: new Date('2025-08-10') }
    ],
    lastAudit: new Date('2024-09-20'),
    riskLevel: 'medium',
    revenue: 180000
  },
  {
    id: '3',
    vendorName: 'Fashion Forward',
    businessName: 'Fashion Forward Textiles',
    category: 'Apparel',
    complianceScore: 58,
    certificates: [
      { type: 'ISI', status: 'expired', expiryDate: new Date('2024-05-15') },
      { type: 'Eco-Tex', status: 'pending', expiryDate: new Date('2025-01-01') }
    ],
    lastAudit: new Date('2024-08-10'),
    riskLevel: 'high',
    revenue: 95000
  }
];

export const VendorComplianceTracker: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedRisk, setSelectedRisk] = useState('all');

  const getComplianceColor = (score: number) => {
    if (score >= 90) return 'text-success';
    if (score >= 70) return 'text-warning';
    return 'text-destructive';
  };

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'low': return 'default';
      case 'medium': return 'secondary';
      case 'high': return 'destructive';
      default: return 'outline';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'valid': return <CheckCircle className="h-4 w-4 text-success" />;
      case 'expiring': return <Clock className="h-4 w-4 text-accent" />;
      case 'expired': return <AlertTriangle className="h-4 w-4 text-destructive" />;
      case 'pending': return <Clock className="h-4 w-4 text-primary" />;
      default: return <Shield className="h-4 w-4" />;
    }
  };

  const filteredVendors = mockVendorCompliance?.filter(vendor => {
    const matchesSearch = vendor.vendorName?.toLowerCase().includes(searchQuery?.toLowerCase()) ||
                         vendor.businessName?.toLowerCase().includes(searchQuery?.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || vendor.category === selectedCategory;
    const matchesRisk = selectedRisk === 'all' || vendor.riskLevel === selectedRisk;
    
    return matchesSearch && matchesCategory && matchesRisk;
  });

  const avgComplianceScore = Math.round(
    mockVendorCompliance?.reduce((sum, v) => sum + v.complianceScore, 0) / mockVendorCompliance?.length
  );

  const riskBreakdown = {
    low: mockVendorCompliance?.filter(v => v.riskLevel === 'low').length,
    medium: mockVendorCompliance?.filter(v => v.riskLevel === 'medium').length,
    high: mockVendorCompliance?.filter(v => v.riskLevel === 'high').length
  };

  return (
    <div className="space-y-6">
      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <Shield className="h-8 w-8 text-primary" />
              <div>
                <p className="text-sm font-medium">Avg Compliance</p>
                <p className="text-2xl font-bold">{avgComplianceScore}%</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <CheckCircle className="h-8 w-8 text-success" />
              <div>
                <p className="text-sm font-medium">Low Risk</p>
                <p className="text-2xl font-bold">{riskBreakdown.low}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <Clock className="h-8 w-8 text-accent" />
              <div>
                <p className="text-sm font-medium">Medium Risk</p>
                <p className="text-2xl font-bold">{riskBreakdown.medium}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <AlertTriangle className="h-8 w-8 text-destructive" />
              <div>
                <p className="text-sm font-medium">High Risk</p>
                <p className="text-2xl font-bold">{riskBreakdown.high}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-4">
        <div className="relative flex-1 min-w-64">
          <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search vendors..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        
        <Select value={selectedCategory} onValueChange={setSelectedCategory}>
          <SelectTrigger className="w-48">
            <SelectValue placeholder="All Categories" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Categories</SelectItem>
            <SelectItem value="Electronics">Electronics</SelectItem>
            <SelectItem value="Food & Beverages">Food & Beverages</SelectItem>
            <SelectItem value="Apparel">Apparel</SelectItem>
          </SelectContent>
        </Select>

        <Select value={selectedRisk} onValueChange={setSelectedRisk}>
          <SelectTrigger className="w-40">
            <SelectValue placeholder="All Risk Levels" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Risk Levels</SelectItem>
            <SelectItem value="low">Low Risk</SelectItem>
            <SelectItem value="medium">Medium Risk</SelectItem>
            <SelectItem value="high">High Risk</SelectItem>
          </SelectContent>
        </Select>

        <Button variant="outline" className="flex items-center gap-2">
          <Download className="h-4 w-4" />
          Export Report
        </Button>
      </div>

      {/* Vendor Compliance Table */}
      <Card>
        <CardHeader>
          <CardTitle>Vendor Compliance Status</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredVendors?.map(vendor => (
              <div key={vendor.id} className="p-4 border rounded-lg">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h4 className="font-semibold">{vendor.vendorName}</h4>
                    <p className="text-sm text-muted-foreground">{vendor.businessName}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <Badge variant="outline">{vendor.category}</Badge>
                      <Badge variant={getRiskColor(vendor.riskLevel) as any}>
                        {vendor.riskLevel} risk
                      </Badge>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium">Compliance Score</p>
                    <p className={`text-2xl font-bold ${getComplianceColor(vendor.complianceScore)}`}>
                      {vendor.complianceScore}%
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <p className="text-sm font-medium mb-2">Certificates</p>
                    <div className="space-y-1">
                      {vendor.certificates?.map((cert, index) => (
                        <div key={index} className="flex items-center gap-2 text-sm">
                          {getStatusIcon(cert.status)}
                          <span>{cert.type}</span>
                          <Badge variant="outline" className="text-xs">
                            Expires {cert.expiryDate.toLocaleDateString()}
                          </Badge>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="text-sm font-medium mb-2">Performance</p>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Revenue</span>
                        <span className="font-medium">₹{(vendor.revenue / 100)?.toLocaleString() || 0}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Last Audit</span>
                        <span>{vendor.lastAudit.toLocaleDateString()}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <Progress value={vendor.complianceScore} className="mb-3" />

                <div className="flex justify-end space-x-2">
                  <Button variant="outline" size="sm">View Details</Button>
                  <Button variant="outline" size="sm">Schedule Audit</Button>
                  <Button variant="outline" size="sm">Send Notice</Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};