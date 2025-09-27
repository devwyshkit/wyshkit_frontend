import { renderWithProviders, testDataFactories, mockFetch } from '@/utils/testUtils';
import { UnifiedProductCard } from '@/components/ui/unified-product-card';
import { screen, fireEvent } from '@testing-library/react';

describe('UnifiedProductCard', () => {
  beforeEach(() => {
    mockFetch(testDataFactories.product());
  });

  it('renders product information correctly', () => {
    const product = testDataFactories.product({
      name: 'Test Product',
      price: 99.99
    });

    renderWithProviders(
      <UnifiedProductCard
        id={product.id}
        title={product.name}
        price={product.price}
        image={product.image}
        vendor={{ name: 'Test Vendor' }}
      />
    );

    expect(screen.getByText('Test Product')).toBeInTheDocument();
    expect(screen.getByText('$99.99')).toBeInTheDocument();
  });

  it('handles add to cart click', () => {
    const onAddToCart = jest.fn();
    const product = testDataFactories.product();

    renderWithProviders(
      <UnifiedProductCard
        id={product.id}
        title={product.name}
        price={product.price}
        image={product.image}
        vendor={{ name: 'Test Vendor' }}
        onAddToCart={onAddToCart}
      />
    );

    const addToCartButton = screen.getByText('Add to Cart');
    fireEvent.click(addToCartButton);

    expect(onAddToCart).toHaveBeenCalledWith(product.id);
  });

  it('meets accessibility requirements', () => {
    const product = testDataFactories.product();

    const { container } = renderWithProviders(
      <UnifiedProductCard
        id={product.id}
        title={product.name}
        price={product.price}
        image={product.image}
        vendor={{ name: 'Test Vendor' }}
      />
    );

    // Check for proper alt text
    const image = screen.getByAltText(product.name);
    expect(image).toBeInTheDocument();

    // Check for proper button labeling
    const addToCartButton = screen.getByRole('button', { name: /add to cart/i });
    expect(addToCartButton).toBeInTheDocument();
  });
});
