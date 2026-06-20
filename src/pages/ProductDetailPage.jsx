import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Container from '../components/layout/Container';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import { formatPrice } from '../components/ui/PriceTag';
import { getProductById } from '../data/productCatalog';
import { useAddToCart } from '../hooks/useAddToCart';
import usePageMeta from '../hooks/usePageMeta';
import { fetchProductById } from '../services/productService';
import { hasApiConfigured } from '../services/apiClient';
import { getProductImage } from '../utils/getProductImage';

function ProductDetailPage() {
  const { id } = useParams();
  const addToCart = useAddToCart();
  const [product, setProduct] = useState(() => getProductById(id));
  const [loading, setLoading] = useState(hasApiConfigured());

  usePageMeta({
    title: product ? `${product.name} | Slick` : 'Product Details | Slick',
    description:
      product?.description ??
      'View product details and add premium footwear to your Slick cart.',
  });

  useEffect(() => {
    if (!hasApiConfigured()) {
      setProduct(getProductById(id));
      setLoading(false);
      return undefined;
    }

    let cancelled = false;
    setLoading(true);

    fetchProductById(id)
      .then((result) => {
        if (!cancelled) {
          setProduct(result);
        }
      })
      .finally(() => {
        if (!cancelled) {
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [id]);

  if (loading) {
    return (
      <Container className="py-16">
        <div className="grid animate-pulse gap-10 lg:grid-cols-2">
          <div className="aspect-square bg-brand-gray-100" />
          <div className="space-y-4">
            <div className="h-8 w-2/3 bg-brand-gray-100" />
            <div className="h-6 w-1/3 bg-brand-gray-100" />
            <div className="h-24 w-full bg-brand-gray-100" />
          </div>
        </div>
      </Container>
    );
  }

  if (!product) {
    return (
      <Container className="py-20 text-center">
        <h1 className="text-3xl font-bold">Product not found</h1>
        <p className="mt-3 text-gray-600">
          The product you are looking for does not exist.
        </p>
        <Link to="/shop" className="mt-8 inline-block">
          <Button>Browse Shop</Button>
        </Link>
      </Container>
    );
  }

  return (
    <Container className="py-12 md:py-16">
      <Link
        to="/shop"
        className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-gray-600 transition-colors hover:text-black"
      >
        <ArrowLeft size={16} />
        Back to shop
      </Link>

      <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="relative flex aspect-square items-center justify-center bg-brand-gray-100 p-8 md:p-12">
          {product.isNew && <Badge className="absolute left-4 top-4">NEW</Badge>}
          <img
            src={getProductImage(product.image)}
            alt={product.name}
            className="h-full w-full object-contain"
          />
        </div>

        <div className="space-y-6">
          <div>
            {product.category && (
              <p className="text-xs font-medium uppercase tracking-widest text-gray-500">
                {product.category}
              </p>
            )}
            <h1 className="mt-2 text-3xl font-bold tracking-tight md:text-4xl">
              {product.name}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="text-2xl font-bold">{formatPrice(product.price)}</span>
            {product.originalPrice && (
              <span className="text-lg text-gray-400 line-through">
                {formatPrice(product.originalPrice)}
              </span>
            )}
          </div>

          <p className="text-sm leading-relaxed text-gray-600 md:text-base">
            {product.description}
          </p>

          <Button onClick={() => addToCart(product)}>Add to Cart</Button>
        </div>
      </div>
    </Container>
  );
}

export default ProductDetailPage;
