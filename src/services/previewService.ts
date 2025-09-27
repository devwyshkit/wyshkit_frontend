import { useState, useEffect, useCallback } from 'react';

import { getInitials, safeString, safeNumber, safeSplit, safeFilterText } from '@/utils/safe-operations';
import { safeUserDisplay, safeVendorDisplay, safeProductDisplay, safeRatingDisplay } from '@/utils/runtime-safety';
interface PreviewItem {
  id: string;
  src: string;
  alt: string;
  title?: string;
  description?: string;
  type: 'image' | 'video' | 'document';
  metadata?: Record<string, any>;
}

interface PreviewService {
  getPreview: (id: string) => PreviewItem | null;
  getAllPreviews: () => PreviewItem[];
  addPreview: (preview: PreviewItem) => void;
  updatePreview: (id: string, updates: Partial<PreviewItem>) => void;
  deletePreview: (id: string) => void;
  searchPreviews: (query: string) => PreviewItem[];
}

export const usePreviewService = (): PreviewService => {
  const [previews, setPreviews] = useState<PreviewItem[]>([]);

  useEffect(() => {
    // Load previews from localStorage or API
    try {
      const savedPreviews = localStorage.getItem('previews');
      if (savedPreviews) {
        setPreviews(JSON.parse(savedPreviews));
      }
    } catch (error) {
      console.warn('Failed to load previews from localStorage:', error);
      // Continue with empty array
      setPreviews([]);
    }
  }, []);

  const savePreviews = useCallback((newPreviews: PreviewItem[]) => {
    try {
      setPreviews(newPreviews);
      localStorage.setItem('previews', JSON.stringify(newPreviews));
    } catch (error) {
      console.warn('Failed to save previews to localStorage:', error);
      // Fallback: just update state without localStorage
      setPreviews(newPreviews);
    }
  }, []);

  const clearPreviews = useCallback(() => {
    try {
      setPreviews([]);
      localStorage.removeItem('previews');
    } catch (error) {
      console.warn('Failed to clear previews from localStorage:', error);
      setPreviews([]);
    }
  }, []);

  const getPreview = (id: string): PreviewItem | null => {
    return previews?.find(preview => preview.id === id) || null;
  };

  const getAllPreviews = (): PreviewItem[] => {
    return previews;
  };

  const addPreview = (preview: PreviewItem): void => {
    const newPreviews = [...previews, preview];
    savePreviews(newPreviews);
  };

  const updatePreview = (id: string, updates: Partial<PreviewItem>): void => {
    const newPreviews = previews?.map(preview =>
      preview.id === id ? { ...preview, ...updates } : preview
    );
    savePreviews(newPreviews);
  };

  const deletePreview = (id: string): void => {
    const newPreviews = previews?.filter(preview => preview.id !== id);
    savePreviews(newPreviews);
  };

  const searchPreviews = (query: string): PreviewItem[] => {
    const lowercaseQuery = query?.toLowerCase();
    return previews?.filter(preview =>
      preview.title?.toLowerCase().includes(lowercaseQuery) ||
      preview.alt?.toLowerCase().includes(lowercaseQuery) ||
      preview.description?.toLowerCase().includes(lowercaseQuery)
    );
  };

  return {
    getPreview,
    getAllPreviews,
    addPreview,
    updatePreview,
    deletePreview,
    searchPreviews,
    clearPreviews
  };
};

export default usePreviewService;
