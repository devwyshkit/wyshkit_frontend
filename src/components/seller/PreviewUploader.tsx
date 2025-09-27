import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import { Upload, X, Check, Camera } from "lucide-react";
import { toast } from "@/hooks/use-toast";

import { getInitials, safeString, safeNumber, safeSplit, safeFilterText } from '@/utils/safe-operations';
import { safeUserDisplay, safeVendorDisplay, safeProductDisplay, safeRatingDisplay } from '@/utils/runtime-safety';
interface PreviewUploaderProps {
  orderId: string;
  onUpload?: (files: File[], message: string) => void;
  onCancel?: () => void;
}

const PreviewUploader = ({ orderId, onUpload, onCancel }: PreviewUploaderProps) => {
  const [files, setFiles] = useState<{ [key: string]: File | null }>({
    front: null,
    back: null
  });
  const [message, setMessage] = useState("");
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  const handleFileUpload = (type: "front" | "back", file: File) => {
    if (file.size > 10 * 1024 * 1024) {
      toast({
        title: "File too large",
        description: "Please select a file smaller than 10MB",
        variant: "destructive"
      });
      return;
    }

    if (!file.type.startsWith('image/')) {
      toast({
        title: "Invalid file type",
        description: "Please select a JPG or PNG file",
        variant: "destructive"
      });
      return;
    }

    setFiles(prev => ({ ...prev, [type]: file }));
  };

  const removeFile = (type: "front" | "back") => {
    setFiles(prev => ({ ...prev, [type]: null }));
  };

  const handleSubmit = async () => {
    const uploadedFiles = Object.values(files).filter(Boolean) as File[];
    
    if (uploadedFiles?.length === 0) {
      toast({
        title: "No files selected",
        description: "Please upload at least one preview image",
        variant: "destructive"
      });
      return;
    }

    setUploading(true);
    
    // Simulate upload progress
    const interval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 20;
      });
    }, 200);

    setTimeout(() => {
      setUploadProgress(100);
      onUpload?.(uploadedFiles, message);
      
      toast({
        title: "Preview sent!",
        description: "Customer will be notified about the preview",
      });
      
      setUploading(false);
      setUploadProgress(0);
    }, 1500);
  };

  const FileUploadArea = ({ type, label }: { type: "front" | "back", label: string }) => {
    const file = files[type];
    
    return (
      <div className="space-y-2">
        <label className="text-sm font-medium">{label}</label>
        <div className="border-2 border-dashed border-border rounded-lg p-4 transition-colors hover:border-primary/50">
          {file ? (
            <div className="flex items-center justify-between p-2 bg-success/10 rounded border">
              <div className="flex items-center gap-2">
                <Check className="h-4 w-4 text-success" />
                <span className="text-sm text-success">{file.name}</span>
              </div>
              <Button
                size="sm"
                variant="ghost"
                onClick={() => removeFile(type)}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          ) : (
            <div className="text-center">
              <div className="flex justify-center gap-2 mb-2">
                <Upload className="h-6 w-6 text-muted-foreground" />
                <Camera className="h-6 w-6 text-muted-foreground" />
              </div>
              <p className="text-sm text-muted-foreground mb-2">
                Drop image here or browse
              </p>
              <p className="text-xs text-muted-foreground">
                JPG, PNG up to 10MB
              </p>
              <input
                type="file"
                accept="image/*"
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                aria-label={`Upload ${label} image`}
                title={`Upload ${label} image`}
                onChange={(e) => {
                  const selectedFile = e.target.files?.[0];
                  if (selectedFile) {
                    handleFileUpload(type, selectedFile);
                  }
                }}
              />
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Upload Preview Images - Order #{orderId}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* File Upload Areas */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FileUploadArea type="front" label="Front Design" />
          <FileUploadArea type="back" label="Back Design" />
        </div>

        {/* Upload Progress */}
        {uploading && (
          <div className="space-y-2">
            <Progress value={uploadProgress} className="w-full" />
            <p className="text-sm text-center text-muted-foreground">
              Uploading... {uploadProgress}%
            </p>
          </div>
        )}

        {/* Message to Customer */}
        <div className="space-y-2">
          <label className="text-sm font-medium">Message to Customer (Optional)</label>
          <Textarea
            placeholder="Hi! Your design looks great. We'll use screen printing for durability. Production starts right after your approval."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="min-h-20"
            maxLength={500}
          />
          <p className="text-xs text-muted-foreground text-right">
            {message?.length}/500 characters
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3 pt-2">
          <Button 
            onClick={handleSubmit}
            disabled={uploading}
            className="flex-1"
          >
            Send for Approval
          </Button>
          <Button 
            variant="outline" 
            onClick={onCancel}
            disabled={uploading}
          >
            Cancel
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export { PreviewUploader };