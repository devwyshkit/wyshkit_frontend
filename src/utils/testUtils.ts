import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { ReactElement } from 'react';
import { BrowserRouter } from 'react-router-dom';
import { AppProvider } from '@/context/AppContext';

import { getInitials, safeString, safeNumber, safeSplit, safeFilterText } from '@/utils/safe-operations';
import { safeUserDisplay, safeVendorDisplay, safeProductDisplay, safeRatingDisplay } from '@/utils/runtime-safety';
// Custom render function with providers
export const renderWithProviders = (
  ui: ReactElement,
  options: {
    route?: string;
    initialState?: any;
  } = {}
) => {
  const { route = '/' } = options;
  
  window.history.pushState({}, 'Test page', route);
  
  return render(
    <BrowserRouter>
      <AppProvider>
        {ui}
      </AppProvider>
    </BrowserRouter>
  );
};

// Mock API responses
export const mockApiResponse = <T>(data: T, delay: number = 0): Promise<T> => {
  return new Promise((resolve) => {
    setTimeout(() => resolve(data), delay);
  });
};

// Mock localStorage
export const mockLocalStorage = () => {
  const store: Record<string, string> = {};
  
  return {
    getItem: jest.fn((key: string) => store[key] || null),
    setItem: jest.fn((key: string, value: string) => {
      store[key] = value;
    }),
    removeItem: jest.fn((key: string) => {
      delete store[key];
    }),
    clear: jest.fn(() => {
      Object.keys(store).forEach(key => delete store[key]);
    })
  };
};

// Mock fetch
export const mockFetch = (response: any, status: number = 200) => {
  global.fetch = jest.fn(() =>
    Promise.resolve({
      ok: status >= 200 && status < 300,
      status,
      json: () => Promise.resolve(response),
      text: () => Promise.resolve(JSON.stringify(response))
    })
  ) as jest.Mock;
};

// Test data factories
export const testDataFactories = {
  user: (overrides: Partial<any> = {}) => ({
    id: '1',
    email: 'test@example.com',
    name: 'Test User',
    role: 'customer',
    ...overrides
  }),
  
  product: (overrides: Partial<any> = {}) => ({
    id: '1',
    name: 'Test Product',
    price: 99.99,
    description: 'Test product description',
    image: '/test-image.jpg',
    ...overrides
  }),
  
  order: (overrides: Partial<any> = {}) => ({
    id: '1',
    userId: '1',
    items: [],
    total: 99.99,
    status: 'pending',
    createdAt: new Date().toISOString(),
    ...overrides
  })
};

// Custom matchers
export const customMatchers = {
  toBeInTheDocument: () => ({
    compare: (actual: any) => ({
      pass: document.body.contains(actual),
      message: () => 'Expected element to be in the document'
    })
  })
};

// Performance testing utilities
export const performanceTestUtils = {
  measureRenderTime: async (component: ReactElement) => {
    const start = performance.now();
    renderWithProviders(component);
    const end = performance.now();
    return end - start;
  },
  
  measureInteractionTime: async (component: ReactElement, interaction: () => void) => {
    const { rerender } = renderWithProviders(component);
    const start = performance.now();
    interaction();
    await waitFor(() => {
      // Wait for any async updates
    });
    const end = performance.now();
    return end - start;
  }
};

// Accessibility testing utilities
export const accessibilityTestUtils = {
  checkAriaLabels: (container: HTMLElement) => {
    const elements = container.querySelectorAll('[role]');
    const issues: string[] = [];
    
    elements?.forEach(element => {
      if (!element.getAttribute('aria-label') && !element.getAttribute('aria-labelledby')) {
        issues.push(`Element with role="${element.getAttribute('role')}" missing aria-label`);
      }
    });
    
    return issues;
  },
  
  checkColorContrast: (element: HTMLElement) => {
    // This would need a proper color contrast checking library
    // For now, return a placeholder
    return [];
  }
};

export default {
  renderWithProviders,
  mockApiResponse,
  mockLocalStorage,
  mockFetch,
  testDataFactories,
  customMatchers,
  performanceTestUtils,
  accessibilityTestUtils
};
