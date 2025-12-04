import { motion, AnimatePresence } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface HeroProps {
  onShopNowClick: () => void;
}

const carouselSlides = [
  {
    title: "Simple, functional, beautiful",
    description: "Discover our curated collection of everyday essentials designed for a better life. Quality products with timeless design and practical functionality.",
    image: "https://images.unsplash.com/photo-1621341104239-d11fd41673ec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsJTIwaG9tZSUyMGRlY29yfGVufDF8fHx8MTc2NDc2MTQ0NXww&ixlib=rb-4.1.0&q=80&w=1080",
    badge: "Limited Offer",
    badgeText: "20% Off New Arrivals"
  },
  {
    title: "Furniture that fits your life",
    description: "Thoughtfully designed furniture pieces that bring harmony and function to your living space. Minimalist aesthetics meet maximum comfort.",
    image: "https://images.unsplash.com/photo-1586310520462-658e93388399?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsJTIwZnVybml0dXJlJTIwcm9vbXxlbnwxfHx8fDE3NjQ4NTcxNzl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    badge: "New Collection",
    badgeText: "Furniture Essentials"
  },
  {
    title: "Kitchen essentials",
    description: "Elevate your cooking experience with our carefully selected kitchen tools and tableware. Simple design that makes everyday meals special.",
    image: "https://images.unsplash.com/photo-1571987530791-58e3e7744d99?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsJTIwa2l0Y2hlbiUyMHRhYmxld2FyZXxlbnwxfHx8fDE3NjQ4NTcxODB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    badge: "Best Sellers",
    badgeText: "Kitchen Collection"
  },
  {
    title: "Stationery for clarity",
    description: "Premium writing tools and organization essentials that inspire productivity. Clean lines and quality materials for your creative journey.",
    image: "https://images.unsplash.com/photo-1523634540939-0be5fba32c8f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsJTIwc3RhdGlvbmVyeSUyMGRlc2t8ZW58MXx8fHwxNzY0ODU3MTgwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    badge: "Featured",
    badgeText: "Stationery Must-Haves"
  }
];

export function Hero({ onShopNowClick }: HeroProps) {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % carouselSlides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % carouselSlides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + carouselSlides.length) % carouselSlides.length);
  };

  return (
    <section className="bg-neutral-50 border-b border-neutral-200 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative py-16 md:py-24">
          {/* Carousel Container */}
          <div className="relative overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide}
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ duration: 0.5 }}
                className="grid md:grid-cols-2 gap-12 items-center"
              >
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                >
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                  >
                    <h2 className="text-neutral-800 mb-4">{carouselSlides[currentSlide].title}</h2>
                  </motion.div>
                  <motion.p
                    className="text-neutral-600 mb-8"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                  >
                    {carouselSlides[currentSlide].description}
                  </motion.p>
                  <motion.button
                    className="bg-neutral-800 text-white px-8 py-3 hover:bg-neutral-700 transition-all relative overflow-hidden group"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.5 }}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={onShopNowClick}
                  >
                    <span className="relative z-10">Shop Now</span>
                    <motion.div
                      className="absolute inset-0 bg-neutral-900"
                      initial={{ x: '-100%' }}
                      whileHover={{ x: 0 }}
                      transition={{ duration: 0.3 }}
                    />
                  </motion.button>
                </motion.div>

                <motion.div
                  className="relative aspect-square md:aspect-[4/3]"
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                >
                  <div className="absolute inset-0 bg-neutral-200 rounded-lg overflow-hidden">
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.4 }}
                      className="w-full h-full"
                    >
                      <ImageWithFallback
                        src={carouselSlides[currentSlide].image}
                        alt="Hero"
                        className="w-full h-full object-cover"
                      />
                    </motion.div>
                  </div>
                  <motion.div
                    className="absolute -bottom-6 -right-6 bg-white p-6 rounded-lg shadow-lg"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6, delay: 0.7 }}
                  >
                    <p className="text-sm text-neutral-600 mb-1">{carouselSlides[currentSlide].badge}</p>
                    <p className="text-neutral-800">{carouselSlides[currentSlide].badgeText}</p>
                  </motion.div>
                </motion.div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={prevSlide}
            className="absolute left-0 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-3 rounded-full shadow-lg transition-all z-10"
            aria-label="Previous slide"
          >
            <ChevronLeft className="size-6 text-neutral-800" />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-0 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-3 rounded-full shadow-lg transition-all z-10"
            aria-label="Next slide"
          >
            <ChevronRight className="size-6 text-neutral-800" />
          </button>

          {/* Navigation Dots */}
          <div className="flex justify-center gap-2 mt-8">
            {carouselSlides.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`transition-all ${
                  index === currentSlide
                    ? 'w-8 bg-neutral-800'
                    : 'w-2 bg-neutral-300 hover:bg-neutral-400'
                } h-2 rounded-full`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}