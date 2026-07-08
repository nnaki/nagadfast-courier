'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import {
  ShoppingCart,
  Star,
  TrendingUp,
  Store,
  ArrowRight,
  Heart,
  Eye,
  Flame,
  Sparkles,
  MapPin,
  Truck,
  ShieldCheck,
} from 'lucide-react';

interface Product {
  id: string;
  name: string;
  shopName: string;
  price: number;
  originalPrice: number | null;
  imageUrl: string;
  category: string;
  rating: number;
  reviewCount: number;
  isTrending: boolean;
}

const categoryColors: Record<string, string> = {
  Electronics: 'bg-blue-50 text-blue-700 border-blue-100',
  Fashion: 'bg-pink-50 text-pink-700 border-pink-100',
  Grocery: 'bg-green-50 text-green-700 border-green-100',
  Footwear: 'bg-amber-50 text-amber-700 border-amber-100',
  Home: 'bg-purple-50 text-purple-700 border-purple-100',
  Sports: 'bg-red-50 text-red-700 border-red-100',
};

const categoryIcons: Record<string, string> = {
  Electronics: '📱',
  Fashion: '👗',
  Grocery: '🛒',
  Footwear: '👟',
  Home: '🏠',
  Sports: '⚽',
};

const topShops = [
  { name: 'GadgetZone BD', products: '2,400+', rating: 4.8 },
  { name: 'StyleHub Dhaka', products: '1,800+', rating: 4.7 },
  { name: 'TechBazar', products: '3,100+', rating: 4.6 },
  { name: 'FreshMart BD', products: '5,200+', rating: 4.9 },
  { name: 'SneakerWorld BD', products: '980+', rating: 4.5 },
];

const marketplaceFeatures = [
  { icon: Truck, label: 'Same-Day Delivery', desc: 'Dhaka & Chittagong' },
  { icon: ShieldCheck, label: '100% Authentic', desc: 'Verified merchants only' },
  { icon: MapPin, label: 'Live Tracking', desc: 'Real-time GPS updates' },
  { icon: Sparkles, label: 'AI Recommended', desc: 'Personalized for you' },
];

export default function NagadMartSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [products, setProducts] = useState<Product[]>([]);
  const [hoveredProduct, setHoveredProduct] = useState<string | null>(null);

  useEffect(() => {
    fetch('/api/products')
      .then((res) => res.ok ? res.json() : [])
      .then(setProducts)
      .catch(() => {});
  }, []);

  return (
    <section id="nagadmart" ref={ref} className="py-20 sm:py-28 bg-white relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 right-0 w-[500px] h-[500px] rounded-full bg-[oklch(0.68_0.19_50/0.04)] blur-3xl" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-[oklch(0.55_0.22_25/0.04)] blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <Badge variant="secondary" className="px-4 py-1.5 text-sm font-semibold bg-[oklch(0.55_0.22_25/0.1)] text-[oklch(0.55_0.22_25)] border-[oklch(0.55_0.22_25/0.2)] mb-4">
            <Flame className="mr-1.5 h-3.5 w-3.5" />
            Trending Now on NagadMart
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-foreground mb-4">
            Bangladesh&apos;s Fastest Growing
            <span className="text-gradient"> Marketplace</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            AI-personalized shopping with same-day delivery. Every product verified, every merchant trusted.
          </p>
        </motion.div>

        {/* Marketplace Features Bar */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-4 sm:gap-8 mb-12"
        >
          {marketplaceFeatures.map((feat) => (
            <div key={feat.label} className="flex items-center gap-2 text-sm text-muted-foreground">
              <feat.icon className="h-5 w-5 text-[oklch(0.68_0.19_50)]" />
              <div>
                <div className="font-semibold text-foreground">{feat.label}</div>
                <div className="text-xs">{feat.desc}</div>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Product Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 mb-16">
          {(products.length > 0 ? products : Array(8).fill(null)).map((product, i) => (
            <motion.div
              key={product?.id ?? i}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.1 + i * 0.06 }}
              onMouseEnter={() => setHoveredProduct(product?.id ?? '')}
              onMouseLeave={() => setHoveredProduct(null)}
              className="group"
            >
              <Card className="overflow-hidden border-[oklch(0.92_0.01_80)] hover:shadow-xl hover:shadow-[oklch(0.68_0.19_50/0.08)] transition-all cursor-pointer">
                {/* Product Image */}
                <div className="relative aspect-square bg-gradient-to-br from-[oklch(0.96_0.02_70)] to-[oklch(0.92_0.03_60)] flex items-center justify-center overflow-hidden">
                  {product?.imageUrl && product.imageUrl.startsWith('/products/') ? (
                    <img
                      src={product.imageUrl}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      loading="lazy"
                    />
                  ) : (
                    <div className="text-5xl sm:text-6xl opacity-30 group-hover:scale-110 transition-transform duration-300">
                      {product ? (categoryIcons[product.category] ?? '📦') : '📦'}
                    </div>
                  )}
                  {/* Discount Badge */}
                  {product?.originalPrice && (
                    <Badge className="absolute top-2 left-2 bg-[oklch(0.55_0.22_25)] text-white text-[10px] px-1.5 py-0.5 font-bold">
                      -{Math.round((1 - product.price / product.originalPrice) * 100)}%
                    </Badge>
                  )}
                  {/* Quick Actions */}
                  {hoveredProduct === product?.id && (
                    <motion.div
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="absolute bottom-2 right-2 flex gap-1.5"
                    >
                      <div className="h-8 w-8 rounded-full bg-white shadow-md flex items-center justify-center hover:bg-[oklch(0.55_0.22_25/0.1)] transition-colors cursor-pointer">
                        <Heart className="h-3.5 w-3.5" />
                      </div>
                      <div className="h-8 w-8 rounded-full bg-white shadow-md flex items-center justify-center hover:bg-[oklch(0.68_0.19_50/0.1)] transition-colors cursor-pointer">
                        <Eye className="h-3.5 w-3.5" />
                      </div>
                    </motion.div>
                  )}
                </div>
                <CardContent className="p-3 sm:p-4">
                  <div className="flex items-center gap-1 mb-1">
                    <span className={`text-[10px] font-semibold px-1.5 py-0.5 rounded ${product ? (categoryColors[product.category] ?? 'bg-gray-50 text-gray-700 border-gray-100') : 'bg-gray-50 text-gray-400'}`}>
                      {product?.category ?? 'Loading...'}
                    </span>
                  </div>
                  <h4 className="text-sm font-semibold text-foreground line-clamp-2 leading-snug min-h-[2.5rem]">
                    {product?.name ?? 'Loading product...'}
                  </h4>
                  <p className="text-xs text-muted-foreground mt-1">{product?.shopName ?? ''}</p>
                  <div className="flex items-center gap-1.5 mt-2">
                    <span className="text-base font-extrabold text-[oklch(0.55_0.22_25)]">
                      ৳{product?.price.toLocaleString() ?? '---'}
                    </span>
                    {product?.originalPrice && (
                      <span className="text-xs text-muted-foreground line-through">
                        ৳{product.originalPrice.toLocaleString()}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-1 mt-1.5">
                    <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                    <span className="text-xs font-semibold text-foreground">{product?.rating ?? '0'}</span>
                    <span className="text-xs text-muted-foreground">({product?.reviewCount?.toLocaleString() ?? '0'})</span>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Top Shops */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <h3 className="text-xl font-extrabold text-foreground mb-6 text-center">Top Shops on NagadMart</h3>
          <div className="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide">
            {topShops.map((shop, i) => (
              <motion.div
                key={shop.name}
                initial={{ opacity: 0, x: 20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.6 + i * 0.08 }}
                className="snap-start shrink-0"
              >
                <Card className="w-56 border-[oklch(0.92_0.01_80)] hover:shadow-lg hover:border-[oklch(0.68_0.19_50/0.2)] transition-all cursor-pointer group">
                  <CardContent className="p-4 flex items-center gap-3">
                    <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-[oklch(0.68_0.19_50/0.1)] to-[oklch(0.55_0.22_25/0.05)] flex items-center justify-center text-xl shrink-0 group-hover:scale-110 transition-transform">
                      <Store className="h-6 w-6 text-[oklch(0.68_0.19_50)]" />
                    </div>
                    <div className="min-w-0">
                      <h4 className="text-sm font-bold text-foreground truncate">{shop.name}</h4>
                      <p className="text-xs text-muted-foreground">{shop.products} products</p>
                      <div className="flex items-center gap-1 mt-0.5">
                        <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                        <span className="text-xs font-semibold">{shop.rating}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="text-center mt-12"
        >
          <Button
            size="lg"
            className="bg-gradient-to-r from-[oklch(0.55_0.22_25)] to-[oklch(0.5_0.2_20)] hover:from-[oklch(0.5_0.22_22)] hover:to-[oklch(0.45_0.2_18)] text-white shadow-xl shadow-[oklch(0.55_0.22_25/0.2)] rounded-2xl font-semibold px-8 py-6 group"
          >
            <ShoppingCart className="mr-2 h-5 w-5" />
            Explore NagadMart
            <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
          </Button>
        </motion.div>
      </div>
    </section>
  );
}