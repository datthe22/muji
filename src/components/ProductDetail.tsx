import { ArrowLeft, Check, Truck, RefreshCw, Shield } from 'lucide-react';
import { Button } from './ui/button';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { motion } from 'motion/react';
import { useState } from 'react';
import type { Product } from '../App';

interface ProductDetailProps {
  product: Product;
  onBack: () => void;
  onAddToCart: (product: Product) => void;
}

export function ProductDetail({ product, onBack, onAddToCart }: ProductDetailProps) {
  const [isAdded, setIsAdded] = useState(false);

  const handleAddToCart = () => {
    onAddToCart(product);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <motion.button
        onClick={onBack}
        className="flex items-center gap-2 text-neutral-600 hover:text-neutral-800 mb-8 transition-colors"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        whileHover={{ x: -5 }}
      >
        <ArrowLeft className="size-4" />
        Back to products
      </motion.button>

      <div className="grid md:grid-cols-2 gap-12">
        <motion.div
          className="aspect-square bg-neutral-100 rounded-lg overflow-hidden"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            className="w-full h-full"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.4 }}
          >
            <ImageWithFallback
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </motion.div>
        </motion.div>

        <motion.div
          className="flex flex-col"
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="flex-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <h1 className="text-neutral-800 mb-4">{product.name}</h1>
            </motion.div>

            <motion.p
              className="text-neutral-800 mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              ${product.price.toFixed(2)}
            </motion.p>

            <motion.p
              className="text-neutral-600 mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
            >
              {product.description}
            </motion.p>

            <motion.div
              className="space-y-4 mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
            >
              <div className="flex gap-4 text-sm">
                <span className="text-neutral-600 w-24">Material:</span>
                <span className="text-neutral-800">Natural materials</span>
              </div>
              <div className="flex gap-4 text-sm">
                <span className="text-neutral-600 w-24">Origin:</span>
                <span className="text-neutral-800">Handcrafted</span>
              </div>
              <div className="flex gap-4 text-sm">
                <span className="text-neutral-600 w-24">Care:</span>
                <span className="text-neutral-800">Easy to maintain</span>
              </div>
            </motion.div>

            <motion.div
              className="grid grid-cols-3 gap-4 mb-8 p-4 bg-neutral-50 rounded-lg"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.7 }}
            >
              <div className="text-center">
                <Truck className="size-5 mx-auto mb-2 text-neutral-600" />
                <p className="text-xs text-neutral-600">Free Shipping</p>
              </div>
              <div className="text-center">
                <RefreshCw className="size-5 mx-auto mb-2 text-neutral-600" />
                <p className="text-xs text-neutral-600">Easy Returns</p>
              </div>
              <div className="text-center">
                <Shield className="size-5 mx-auto mb-2 text-neutral-600" />
                <p className="text-xs text-neutral-600">Quality Assured</p>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.8 }}
          >
            <Button
              onClick={handleAddToCart}
              className="w-full bg-neutral-800 hover:bg-neutral-700 text-white py-6 relative overflow-hidden"
              disabled={isAdded}
            >
              <motion.span
                className="flex items-center justify-center gap-2"
                animate={isAdded ? { scale: [1, 1.2, 1] } : {}}
                transition={{ duration: 0.3 }}
              >
                {isAdded ? (
                  <>
                    <Check className="size-5" />
                    Added to Cart!
                  </>
                ) : (
                  'Add to Cart'
                )}
              </motion.span>
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}