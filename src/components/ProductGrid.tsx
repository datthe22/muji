import { ProductCard } from './ProductCard';
import { motion } from 'motion/react';
import type { Product } from '../App';

interface ProductGridProps {
  selectedCategory: string;
  onProductClick: (product: Product) => void;
}

const products: Product[] = [
  {
    id: '1',
    name: 'Oak Wood Side Table',
    category: 'furniture',
    price: 89.00,
    image: 'https://images.unsplash.com/photo-1551231581-684f5c285fc0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsJTIwZnVybml0dXJlfGVufDF8fHx8MTc2NDg1MzM5MHww&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Minimalist oak wood side table with clean lines and natural finish. Perfect for any room.',
  },
  {
    id: '2',
    name: 'Ceramic Vase Set',
    category: 'home',
    price: 32.00,
    image: 'https://images.unsplash.com/photo-1621341104239-d11fd41673ec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsJTIwaG9tZSUyMGRlY29yfGVufDF8fHx8MTc2NDc2MTQ0NXww&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Set of three ceramic vases in neutral tones. Handcrafted with attention to detail.',
  },
  {
    id: '3',
    name: 'Gel Pen Set',
    category: 'stationery',
    price: 12.00,
    image: 'https://images.unsplash.com/photo-1589760122120-9e7d1e814168?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsJTIwc3RhdGlvbmVyeXxlbnwxfHx8fDE3NjQ4NTMzOTB8MA&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Smooth writing gel pens with 0.5mm tip. Set of 5 in assorted colors.',
  },
  {
    id: '4',
    name: 'Cotton T-Shirt',
    category: 'clothing',
    price: 19.00,
    image: 'https://images.unsplash.com/photo-1604882767135-b41fac508fff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsJTIwY2xvdGhpbmd8ZW58MXx8fHwxNzY0NzkzOTMzfDA&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Premium organic cotton t-shirt with a relaxed fit. Available in multiple colors.',
  },
  {
    id: '5',
    name: 'Stainless Steel Kettle',
    category: 'kitchen',
    price: 45.00,
    image: 'https://images.unsplash.com/photo-1610276173132-c47d148ab626?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsJTIwa2l0Y2hlbnxlbnwxfHx8fDE3NjQ4NTMzOTF8MA&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Durable stainless steel kettle with wooden handle. 1.2L capacity.',
  },
  {
    id: '6',
    name: 'Storage Basket',
    category: 'home',
    price: 28.00,
    image: 'https://images.unsplash.com/photo-1587113208266-b60c810959c4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsJTIwc3RvcmFnZXxlbnwxfHx8fDE3NjQ4NTMzOTF8MA&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Natural woven storage basket. Perfect for organizing any space.',
  },
  {
    id: '7',
    name: 'Wooden Desk Organizer',
    category: 'stationery',
    price: 24.00,
    image: 'https://images.unsplash.com/photo-1589760122120-9e7d1e814168?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsJTIwc3RhdGlvbmVyeXxlbnwxfHx8fDE3NjQ4NTMzOTB8MA&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Bamboo desk organizer with multiple compartments for pens and supplies.',
  },
  {
    id: '8',
    name: 'Linen Apron',
    category: 'kitchen',
    price: 35.00,
    image: 'https://images.unsplash.com/photo-1610276173132-c47d148ab626?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsJTIwa2l0Y2hlbnxlbnwxfHx8fDE3NjQ4NTMzOTF8MA&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Natural linen apron with adjustable straps. Machine washable.',
  },
  {
    id: '9',
    name: 'Linen Bedding Set',
    category: 'home',
    price: 125.00,
    image: 'https://images.unsplash.com/photo-1762199904064-56ddc38eda99?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsJTIwYmVkZGluZyUyMGxpbmVufGVufDF8fHx8MTc2NDg1NDEwMnww&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Pure linen bedding set. Breathable and soft for a comfortable sleep.',
  },
  {
    id: '10',
    name: 'Round Wall Mirror',
    category: 'home',
    price: 68.00,
    image: 'https://images.unsplash.com/photo-1614590302821-3d96b26788ec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsJTIwbWlycm9yJTIwZGVzaWdufGVufDF8fHx8MTc2NDg1NDEwM3ww&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Modern round mirror with wooden frame. Adds depth to any room.',
  },
  {
    id: '11',
    name: 'Ceramic Dinner Plate',
    category: 'kitchen',
    price: 18.00,
    image: 'https://images.unsplash.com/photo-1632996547863-828cf385e4cf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsJTIwcGxhdGUlMjBjZXJhbWljfGVufDF8fHx8MTc2NDg1NDEwM3ww&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Handmade ceramic dinner plate with matte finish. Dishwasher safe.',
  },
  {
    id: '12',
    name: 'Canvas Tote Bag',
    category: 'clothing',
    price: 22.00,
    image: 'https://images.unsplash.com/photo-1574365569389-a10d488ca3fb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsJTIwY2FudmFzJTIwYmFnfGVufDF8fHx8MTc2NDg1NDEwNHww&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Durable canvas tote bag. Perfect for shopping and everyday use.',
  },
  {
    id: '13',
    name: 'Ceramic Coffee Mug',
    category: 'kitchen',
    price: 14.00,
    image: 'https://images.unsplash.com/photo-1613552514403-9170e71dabcf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsJTIwbXVnJTIwY3VwfGVufDF8fHx8MTc2NDg1NDEwM3ww&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Minimalist ceramic mug with comfortable handle. 350ml capacity.',
  },
  {
    id: '14',
    name: 'Linen Cushion Cover',
    category: 'home',
    price: 26.00,
    image: 'https://images.unsplash.com/photo-1584290167373-4a3eb90ce16c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsJTIwY3VzaGlvbiUyMHBpbGxvd3xlbnwxfHx8fDE3NjQ4NTQxMDR8MA&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Soft linen cushion cover. Available in various neutral colors.',
  },
  {
    id: '15',
    name: 'Wooden Wall Shelf',
    category: 'furniture',
    price: 52.00,
    image: 'https://images.unsplash.com/photo-1754735289896-1fa3c2d61255?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsJTIwc2hlbGYlMjB3b29kZW58ZW58MXx8fHwxNzY0ODU0MTA0fDA&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Simple wooden wall shelf. Easy to install and sturdy construction.',
  },
  {
    id: '16',
    name: 'Cotton Bath Towel',
    category: 'home',
    price: 29.00,
    image: 'https://images.unsplash.com/photo-1628602813528-0264682cdc87?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsJTIwdG93ZWwlMjBiYXRocm9vbXxlbnwxfHx8fDE3NjQ4NTQxMDV8MA&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Soft and absorbent cotton bath towel. Quick-drying material.',
  },
  {
    id: '17',
    name: 'Quilted Jacket',
    category: 'clothing',
    price: 98.00,
    image: 'https://images.unsplash.com/photo-1646191153084-45400370bfc0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsJTIwamFja2V0JTIwY2xvdGhpbmd8ZW58MXx8fHwxNzY0ODU0MTA1fDA&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Lightweight quilted jacket. Water-resistant and packable design.',
  },
  {
    id: '18',
    name: 'Wooden Cutting Board',
    category: 'kitchen',
    price: 34.00,
    image: 'https://images.unsplash.com/photo-1596596140859-b60f3fc4f318?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsJTIwY3V0dGluZyUyMGJvYXJkfGVufDF8fHx8MTc2NDg1NDEwNXww&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Solid oak cutting board. Natural wood grain and durable surface.',
  },
  {
    id: '19',
    name: 'Recycled Paper Notebook',
    category: 'stationery',
    price: 8.00,
    image: 'https://images.unsplash.com/photo-1589760122120-9e7d1e814168?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsJTIwc3RhdGlvbmVyeXxlbnwxfHx8fDE3NjQ4NTMzOTB8MA&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Eco-friendly recycled paper notebook. 80 pages with dot grid.',
  },
  {
    id: '20',
    name: 'Cotton Shirt',
    category: 'clothing',
    price: 42.00,
    image: 'https://images.unsplash.com/photo-1604882767135-b41fac508fff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsJTIwY2xvdGhpbmd8ZW58MXx8fHwxNzY0NzkzOTMzfDA&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Classic cotton button-up shirt. Timeless design and comfortable fit.',
  },
  {
    id: '21',
    name: 'Wooden Stool',
    category: 'furniture',
    price: 76.00,
    image: 'https://images.unsplash.com/photo-1551231581-684f5c285fc0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsJTIwZnVybml0dXJlfGVufDF8fHx8MTc2NDg1MzM5MHww&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Compact wooden stool. Multi-purpose use for any room.',
  },
  {
    id: '22',
    name: 'Acrylic Pen Holder',
    category: 'stationery',
    price: 15.00,
    image: 'https://images.unsplash.com/photo-1589760122120-9e7d1e814168?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsJTIwc3RhdGlvbmVyeXxlbnwxfHx8fDE3NjQ4NTMzOTB8MA&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Clear acrylic pen holder. Minimalist design keeps desk tidy.',
  },
  {
    id: '23',
    name: 'Glass Storage Jar',
    category: 'kitchen',
    price: 21.00,
    image: 'https://images.unsplash.com/photo-1610276173132-c47d148ab626?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsJTIwa2l0Y2hlbnxlbnwxfHx8fDE3NjQ4NTMzOTF8MA&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Airtight glass storage jar with bamboo lid. 1L capacity.',
  },
  {
    id: '24',
    name: 'Floor Cushion',
    category: 'home',
    price: 48.00,
    image: 'https://images.unsplash.com/photo-1584290167373-4a3eb90ce16c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsJTIwY3VzaGlvbiUyMHBpbGxvd3xlbnwxfHx8fDE3NjQ4NTQxMDR8MA&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Comfortable floor cushion with removable cover. Perfect for meditation.',
  },
];

export function ProductGrid({ selectedCategory, onProductClick }: ProductGridProps) {
  const filteredProducts = selectedCategory === 'all'
    ? products
    : products.filter(p => p.category === selectedCategory);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mb-8"
      >
        <h2 className="text-neutral-800 mb-2">
          {selectedCategory === 'all' ? 'All Products' : selectedCategory.charAt(0).toUpperCase() + selectedCategory.slice(1)}
        </h2>
        <p className="text-neutral-600">{filteredProducts.length} items available</p>
      </motion.div>

      <motion.div
        className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        {filteredProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onClick={() => onProductClick(product)}
          />
        ))}
      </motion.div>
    </section>
  );
}