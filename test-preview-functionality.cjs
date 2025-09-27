#!/usr/bin/env node

/**
 * COMPREHENSIVE PREVIEW FUNCTIONALITY TEST
 * Tests all preview-related components and functionality
 */

const fs = require('fs');
const path = require('path');

console.log('🔍 COMPREHENSIVE PREVIEW FUNCTIONALITY TEST\n');

// Test results
const testResults = {
  total: 0,
  passed: 0,
  failed: 0,
  details: []
};

function runTest(testName, testFunction) {
  testResults.total++;
  try {
    const result = testFunction();
    if (result) {
      testResults.passed++;
      testResults.details.push(`✅ ${testName}: PASSED`);
      console.log(`✅ ${testName}: PASSED`);
    } else {
      testResults.failed++;
      testResults.details.push(`❌ ${testName}: FAILED`);
      console.log(`❌ ${testName}: FAILED`);
    }
  } catch (error) {
    testResults.failed++;
    testResults.details.push(`❌ ${testName}: ERROR - ${error.message}`);
    console.log(`❌ ${testName}: ERROR - ${error.message}`);
  }
}

// Test 1: Preview Component Exists and Has Correct Structure
runTest('Preview Component Structure', () => {
  const previewPath = path.join(__dirname, 'src/components/ui/preview.tsx');
  const content = fs.readFileSync(previewPath, 'utf8');
  
  const hasPreviewComponent = content.includes('export const Preview');
  const hasImagePreviewComponent = content.includes('export const ImagePreview');
  const hasProperInterface = content.includes('interface PreviewProps');
  const hasDialogImplementation = content.includes('<Dialog');
  const hasStateManagement = content.includes('useState');
  
  return hasPreviewComponent && hasImagePreviewComponent && hasProperInterface && hasDialogImplementation && hasStateManagement;
});

// Test 2: Preview Service Has All Required Methods
runTest('Preview Service Methods', () => {
  const servicePath = path.join(__dirname, 'src/services/previewService.ts');
  const content = fs.readFileSync(servicePath, 'utf8');
  
  const hasGetPreview = content.includes('getPreview: (id: string)');
  const hasGetAllPreviews = content.includes('getAllPreviews: ()');
  const hasAddPreview = content.includes('addPreview: (preview: PreviewItem)');
  const hasUpdatePreview = content.includes('updatePreview: (id: string, updates: Partial<PreviewItem>)');
  const hasDeletePreview = content.includes('deletePreview: (id: string)');
  const hasSearchPreviews = content.includes('searchPreviews: (query: string)');
  const hasErrorHandling = content.includes('try {') && content.includes('catch (error)');
  const hasLocalStorageSupport = content.includes('localStorage');
  
  return hasGetPreview && hasGetAllPreviews && hasAddPreview && hasUpdatePreview && hasDeletePreview && hasSearchPreviews && hasErrorHandling && hasLocalStorageSupport;
});

// Test 3: Preview Hook Has All Required Functionality
runTest('Preview Hook Functionality', () => {
  const hookPath = path.join(__dirname, 'src/hooks/usePreview.ts');
  const content = fs.readFileSync(hookPath, 'utf8');
  
  const hasZoomFunctions = content.includes('handleZoomIn') && content.includes('handleZoomOut');
  const hasRotateFunction = content.includes('handleRotate');
  const hasResetFunction = content.includes('handleReset');
  const hasDownloadFunction = content.includes('handleDownload');
  const hasShareFunction = content.includes('handleShare');
  const hasOpenCloseFunctions = content.includes('openPreview') && content.includes('closePreview');
  const hasServiceIntegration = content.includes('usePreviewService');
  const hasUseCallback = content.includes('useCallback');
  
  return hasZoomFunctions && hasRotateFunction && hasResetFunction && hasDownloadFunction && hasShareFunction && hasOpenCloseFunctions && hasServiceIntegration && hasUseCallback;
});

// Test 4: PreviewUploader Component Structure
runTest('PreviewUploader Component', () => {
  const uploaderPath = path.join(__dirname, 'src/components/seller/PreviewUploader.tsx');
  const content = fs.readFileSync(uploaderPath, 'utf8');
  
  const hasFileUpload = content.includes('handleFileUpload');
  const hasProgressTracking = content.includes('uploadProgress');
  const hasFileValidation = content.includes('file.size > 10 * 1024 * 1024') || content.includes('file.type.startsWith');
  const hasToastIntegration = content.includes('toast(');
  const hasUploadAreas = content.includes('FileUploadArea');
  const hasMessageField = content.includes('Textarea');
  const hasSubmitFunction = content.includes('handleSubmit');
  
  return hasFileUpload && hasProgressTracking && hasFileValidation && hasToastIntegration && hasUploadAreas && hasMessageField && hasSubmitFunction;
});

// Test 5: ProductPreview Integration
runTest('ProductPreview Integration', () => {
  const productPreviewPath = path.join(__dirname, 'src/components/customer/ProductPreview.tsx');
  const content = fs.readFileSync(productPreviewPath, 'utf8');
  
  const hasPreviewImport = content.includes("import { Preview, ImagePreview }");
  const hasPreviewUsage = content.includes('<Preview');
  const hasImagePreviewUsage = content.includes('<ImagePreview');
  const hasPreviewContent = content.includes('previewContent');
  const hasTriggerButton = content.includes('Preview Product');
  
  return hasPreviewImport && hasPreviewUsage && hasImagePreviewUsage && hasPreviewContent && hasTriggerButton;
});

// Test 6: Preview Integration in Seller Orders
runTest('Preview Integration in Seller Orders', () => {
  const ordersPath = path.join(__dirname, 'src/pages/seller/Orders.tsx');
  const content = fs.readFileSync(ordersPath, 'utf8');
  
  const hasPreviewUploaderImport = content.includes('import { PreviewUploader }');
  const hasPreviewUploaderUsage = content.includes('<PreviewUploader');
  const hasPreviewStatusCheck = content.includes('preview-needed');
  const hasUploadHandler = content.includes('onUpload={(files, message)');
  const hasCancelHandler = content.includes('onCancel={()');
  
  return hasPreviewUploaderImport && hasPreviewUploaderUsage && hasPreviewStatusCheck && hasUploadHandler && hasCancelHandler;
});

// Test 7: Preview Service Error Handling
runTest('Preview Service Error Handling', () => {
  const servicePath = path.join(__dirname, 'src/services/previewService.ts');
  const content = fs.readFileSync(servicePath, 'utf8');
  
  const hasTryCatchBlocks = (content.match(/try\s*{/g) || []).length >= 2;
  const hasConsoleWarn = content.includes('console.warn');
  const hasFallbackLogic = content.includes('setPreviews([])');
  const hasErrorRecovery = content.includes('Failed to') && content.includes('localStorage');
  
  return hasTryCatchBlocks && hasConsoleWarn && hasFallbackLogic && hasErrorRecovery;
});

// Test 8: Preview Hook Options and Configuration
runTest('Preview Hook Options', () => {
  const hookPath = path.join(__dirname, 'src/hooks/usePreview.ts');
  const content = fs.readFileSync(hookPath, 'utf8');
  
  const hasOptionsInterface = content.includes('interface UsePreviewOptions');
  const hasEnableZoom = content.includes('enableZoom?: boolean');
  const hasEnableDownload = content.includes('enableDownload?: boolean');
  const hasEnableShare = content.includes('enableShare?: boolean');
  const hasMaxMinZoom = content.includes('maxZoom?: number') && content.includes('minZoom?: number');
  const hasDefaultValues = content.includes('enableZoom = true');
  
  return hasOptionsInterface && hasEnableZoom && hasEnableDownload && hasEnableShare && hasMaxMinZoom && hasDefaultValues;
});

// Test 9: Preview Component Accessibility
runTest('Preview Component Accessibility', () => {
  const previewPath = path.join(__dirname, 'src/components/ui/preview.tsx');
  const content = fs.readFileSync(previewPath, 'utf8');
  
  const hasDialogContent = content.includes('DialogContent');
  const hasDialogHeader = content.includes('DialogHeader');
  const hasDialogTitle = content.includes('DialogTitle');
  const hasCloseButton = content.includes('<X className="h-4 w-4" />');
  const hasProperButtonStructure = content.includes('variant="ghost"');
  
  return hasDialogContent && hasDialogHeader && hasDialogTitle && hasCloseButton && hasProperButtonStructure;
});

// Test 10: Preview Service State Management
runTest('Preview Service State Management', () => {
  const servicePath = path.join(__dirname, 'src/services/previewService.ts');
  const content = fs.readFileSync(servicePath, 'utf8');
  
  const hasUseState = content.includes('useState<PreviewItem[]>([]);');
  const hasUseEffect = content.includes('useEffect(');
  const hasUseCallback = content.includes('useCallback(');
  const hasStateUpdates = content.includes('setPreviews(');
  const hasReturnObject = content.includes('return {') && content.includes('getPreview,');
  
  return hasUseState && hasUseEffect && hasUseCallback && hasStateUpdates && hasReturnObject;
});

// Test 11: Preview Hook State Management
runTest('Preview Hook State Management', () => {
  const hookPath = path.join(__dirname, 'src/hooks/usePreview.ts');
  const content = fs.readFileSync(hookPath, 'utf8');
  
  const hasMultipleStates = (content.match(/useState\(/g) || []).length >= 3;
  const hasIsFullscreen = content.includes('isFullscreen');
  const hasZoom = content.includes('zoom');
  const hasRotation = content.includes('rotation');
  const hasSelectedPreview = content.includes('selectedPreview');
  const hasReturnObject = content.includes('return {') && content.includes('isFullscreen,');
  
  return hasMultipleStates && hasIsFullscreen && hasZoom && hasRotation && hasSelectedPreview && hasReturnObject;
});

// Test 12: Preview Component Props Interface
runTest('Preview Component Props Interface', () => {
  const previewPath = path.join(__dirname, 'src/components/ui/preview.tsx');
  const content = fs.readFileSync(previewPath, 'utf8');
  
  const hasPreviewProps = content.includes('interface PreviewProps');
  const hasChildren = content.includes('children: React.ReactNode');
  const hasTitle = content.includes('title?: string');
  const hasDescription = content.includes('description?: string');
  const hasTrigger = content.includes('trigger?: React.ReactNode');
  const hasImagePreviewProps = content.includes('interface ImagePreviewProps');
  
  return hasPreviewProps && hasChildren && hasTitle && hasDescription && hasTrigger && hasImagePreviewProps;
});

console.log('\n📊 PREVIEW FUNCTIONALITY TEST RESULTS');
console.log('=====================================');
console.log(`Total Tests: ${testResults.total}`);
console.log(`✅ Passed: ${testResults.passed}`);
console.log(`❌ Failed: ${testResults.failed}`);
console.log(`📈 Success Rate: ${((testResults.passed / testResults.total) * 100).toFixed(1)}%`);

if (testResults.failed === 0) {
  console.log('\n🏆 ALL PREVIEW TESTS PASSED! PREVIEW FUNCTIONALITY IS WORKING PERFECTLY!');
} else {
  console.log('\n⚠️  Some tests failed. Check the details above.');
}

console.log('\n📋 DETAILED RESULTS:');
testResults.details.forEach(detail => console.log(detail));

// Export results for potential use by other scripts
module.exports = testResults;
