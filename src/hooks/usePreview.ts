import { useState, useCallback } from 'react';
import { usePreviewService } from '@/services/previewService';

interface UsePreviewOptions {
  enableZoom?: boolean;
  enableDownload?: boolean;
  enableShare?: boolean;
  enableFullscreen?: boolean;
  maxZoom?: number;
  minZoom?: number;
}

export const usePreview = (options: UsePreviewOptions = {}) => {
  const {
    enableZoom = true,
    enableDownload = true,
    enableShare = true,
    enableFullscreen = true,
    maxZoom = 300,
    minZoom = 25
  } = options;

  const [isFullscreen, setIsFullscreen] = useState(false);
  const [zoom, setZoom] = useState(100);
  const [rotation, setRotation] = useState(0);
  const [selectedPreview, setSelectedPreview] = useState<string | null>(null);

  const previewService = usePreviewService();

  const handleZoomIn = useCallback(() => {
    setZoom(prev => Math.min(prev + 25, maxZoom));
  }, [maxZoom]);

  const handleZoomOut = useCallback(() => {
    setZoom(prev => Math.max(prev - 25, minZoom));
  }, [minZoom]);

  const handleRotate = useCallback(() => {
    setRotation(prev => (prev + 90) % 360);
  }, []);

  const handleReset = useCallback(() => {
    setZoom(100);
    setRotation(0);
  }, []);

  const handleDownload = useCallback((src: string, filename?: string) => {
    const link = document.createElement('a');
    link.href = src;
    link.download = filename || 'preview';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }, []);

  const handleShare = useCallback(async (preview: any) => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: preview.title || 'Preview',
          text: preview.description || '',
          url: preview.src
        });
      } catch (error) {
        console.log('Share cancelled');
      }
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(preview.src);
    }
  }, []);

  const openPreview = useCallback((previewId: string) => {
    setSelectedPreview(previewId);
    if (enableFullscreen) {
      setIsFullscreen(true);
    }
  }, [enableFullscreen]);

  const closePreview = useCallback(() => {
    setIsFullscreen(false);
    setSelectedPreview(null);
    handleReset();
  }, [handleReset]);

  return {
    // State
    isFullscreen,
    zoom,
    rotation,
    selectedPreview,
    
    // Actions
    handleZoomIn,
    handleZoomOut,
    handleRotate,
    handleReset,
    handleDownload,
    handleShare,
    openPreview,
    closePreview,
    
    // Service
    previewService,
    
    // Options
    enableZoom,
    enableDownload,
    enableShare,
    enableFullscreen
  };
};

export default usePreview;
