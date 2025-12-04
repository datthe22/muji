import { motion } from 'motion/react';
import { ShoppingCart, Star } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Button } from './ui/button';
import type { Product } from '../App';

interface FeaturedProductsProps {
  onProductClick: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}

const featuredProducts: Product[] = [
  {
    id: 'f1',
    name: 'Minimalist Oak Chair',
    category: 'furniture',
    price: 145.00,
    image: 'https://images.unsplash.com/photo-1579101324336-b71150dc9378?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsJTIwY2hhaXIlMjB3b29kZW58ZW58MXx8fHwxNzY0ODUzNjAzfDA&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Handcrafted oak chair with ergonomic design and timeless appeal.',
  },
  {
    id: 'f2',
    name: 'Modern Table Lamp',
    category: 'home',
    price: 78.00,
    image: 'https://images.unsplash.com/photo-1559834281-d3c438a3dc67?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsJTIwbGFtcCUyMGRlc2lnbnxlbnwxfHx8fDE3NjQ4NTM2MDN8MA&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Elegant desk lamp with adjustable brightness. Perfect for any workspace.',
  },
  {
    id: 'f3',
    name: 'Premium Notebook',
    category: 'stationery',
    price: 16.00,
    image: 'https://images.unsplash.com/photo-1504520169123-768da2d62b57?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsJTIwbm90ZWJvb2slMjBqb3VybmFsfGVufDF8fHx8MTc2NDg1MzYwM3ww&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'High-quality notebook with smooth paper. Ideal for writing and sketching.',
  },
];

export function FeaturedProducts({ onProductClick, onAddToCart }: FeaturedProductsProps) {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="flex items-center justify-between mb-8"
      >
        <div>
          <h2 className="text-neutral-800 mb-2">Featured Collection</h2>
          <p className="text-neutral-600">Carefully selected favorites for modern living</p>
        </div>
        <motion.div
          className="flex items-center gap-2 text-amber-600"
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Star className="size-5 fill-amber-600" />
          <span className="text-sm">Trending Now</span>
        </motion.div>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-8">
        {featuredProducts.map((product, index) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="group relative"
          >
            <div className="relative overflow-hidden rounded-lg bg-neutral-100 mb-4">
              <motion.div
                className="aspect-[3/4] cursor-pointer"
                onClick={() => onProductClick(product)}
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.4 }}
              >
                <ImageWithFallback
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </motion.div>
              
              <motion.div
                className="absolute top-3 right-3 bg-white px-3 py-1 rounded-full text-xs"
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 + 0.3 }}
              >
                {index === 0 ? 'New' : index === 1 ? 'Popular' : 'Best Seller'}
              </motion.div>

              <motion.div
                className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"
                initial={{ y: 20 }}
                whileHover={{ y: 0 }}
              >
                <Button
                  onClick={(e) => {
                    e.stopPropagation();
                    onAddToCart(product);
                  }}
                  className="w-full bg-white text-neutral-800 hover:bg-neutral-100"
                  size="sm"
                >
                  <ShoppingCart className="size-4 mr-2" />
                  Quick Add
                </Button>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 + 0.2 }}
            >
              <h3 className="text-neutral-800 mb-1">{product.name}</h3>
              <p className="text-neutral-600 text-sm mb-2">{product.description}</p>
              <div className="flex items-center justify-between">
                <p className="text-neutral-800">${product.price.toFixed(2)}</p>
                <motion.div
                  className="flex items-center gap-1 text-amber-600"
                  whileHover={{ scale: 1.1 }}
                >
                  <Star className="size-4 fill-amber-600" />
                  <span className="text-sm">4.8</span>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
