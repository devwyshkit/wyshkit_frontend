/**
 * Shared Vendor Data
 * 
 * Centralized vendor data structure to eliminate DRY violations
 */

export interface VendorData {
  id: string;
  title: string;
  subtitle: string;
  avatar: string;
  rating: number;
  reviewCount: number;
  status: 'active' | 'inactive' | 'pending';
  metrics: Array<{
    label: string;
    value: number;
    format: 'currency' | 'number';
    trend: 'up' | 'down' | 'stable';
  }>;
  description: string;
  location: string;
  business?: string;
  name?: string;
}

export const mockVendors: VendorData[] = [
  {
    id: 'v001',
    title: 'TechGifts Studio',
    subtitle: 'TechGifts Electronics Pvt Ltd',
    name: 'TechGifts Studio',
    business: 'TechGifts Electronics Pvt Ltd',
    avatar: '/placeholder.svg',
    rating: 4.6,
    reviewCount: 89,
    status: 'active',
    metrics: [
      { label: 'Monthly Sales', value: 185000, format: 'currency', trend: 'up' },
      { label: 'Orders', value: 89, format: 'number', trend: 'up' }
    ],
    description: 'Mumbai, MH • Electronics • 2 days ago',
    location: 'Mumbai, MH'
  },
  {
    id: 'v002',
    title: 'Creative Prints',
    subtitle: 'Creative Prints & Design',
    name: 'Creative Prints',
    business: 'Creative Prints & Design',
    avatar: '/placeholder.svg',
    rating: 4.2,
    reviewCount: 156,
    status: 'active',
    metrics: [
      { label: 'Monthly Sales', value: 125000, format: 'currency', trend: 'stable' },
      { label: 'Orders', value: 67, format: 'number', trend: 'up' }
    ],
    description: 'Delhi, DL • Printing • 1 day ago',
    location: 'Delhi, DL'
  },
  {
    id: 'v003',
    title: 'GiftBox Solutions',
    subtitle: 'GiftBox Solutions Pvt Ltd',
    name: 'GiftBox Solutions',
    business: 'GiftBox Solutions Pvt Ltd',
    avatar: '/placeholder.svg',
    rating: 4.8,
    reviewCount: 234,
    status: 'active',
    metrics: [
      { label: 'Monthly Sales', value: 245000, format: 'currency', trend: 'up' },
      { label: 'Orders', value: 123, format: 'number', trend: 'up' }
    ],
    description: 'Bangalore, KA • Gifts • 3 days ago',
    location: 'Bangalore, KA'
  }
];

export const getVendorById = (id: string): VendorData | undefined => {
  return mockVendors?.find(vendor => vendor.id === id);
};

export const getVendorsByStatus = (status: VendorData['status']): VendorData[] => {
  return mockVendors?.filter(vendor => vendor.status === status);
};

export const getTopVendors = (limit: number = 5): VendorData[] => {
  return mockVendors
    .sort((a, b) => b.rating - a.rating)
    .slice(0, limit);
};