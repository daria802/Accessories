import { useState } from 'react';
import { X, Heart, ShoppingBag, Minus, Plus } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface ProductDetailPageProps {
  productId: string;
  onClose: () => void;
}

const productDetails = {
  '1': {
    title: 'Ethereal Gold Necklace',
    price: 345,
    images: [
      'https://images.unsplash.com/photo-1611012756377-05e2e4269fa3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb2xkJTIwbmVja2xhY2UlMjBqZXdlbHJ5fGVufDF8fHx8MTc2OTg4NjU3Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      'https://images.unsplash.com/photo-1602752250055-5ebb552fc3ae?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZW5kYW50JTIwbmVja2xhY2UlMjBsdXh1cnl8ZW58MXx8fHwxNzY5ODkwMDY1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    ],
    description:
      'A stunning piece that embodies timeless elegance. Handcrafted from 18k gold with meticulous attention to detail, this necklace features a delicate chain and a beautifully designed pendant.',
    materials: '18k Gold, Ethically sourced',
    dimensions: 'Chain length: 18 inches, Pendant: 0.75 x 0.5 inches',
    colors: [
      { name: 'Gold', hex: '#C5A059' },
      { name: 'Rose Gold', hex: '#E5C3B8' },
      { name: 'White Gold', hex: '#E5E5E5' },
    ],
  },
  '2': {
    title: 'Heritage Leather Watch',
    price: 489,
    images: [
      'https://images.unsplash.com/photo-1636289141131-389e44e981c0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjB3YXRjaCUyMGFjY2Vzc29yaWVzfGVufDF8fHx8MTc2OTg1MjA0N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    ],
    description:
      'A sophisticated timepiece that merges classic design with modern functionality. Features a premium leather strap and Swiss movement.',
    materials: 'Stainless steel case, Genuine leather strap',
    dimensions: 'Case diameter: 40mm',
    colors: [
      { name: 'Brown', hex: '#8B4513' },
      { name: 'Black', hex: '#000000' },
    ],
  },
  '3': {
    title: 'Artisan Leather Tote',
    price: 425,
    images: [
      'https://images.unsplash.com/photo-1760624294469-550753ec203a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsZWF0aGVyJTIwYmFnJTIwYWNjZXNzb3JpZXN8ZW58MXx8fHwxNzY5ODkwMDY0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    ],
    description:
      'Handcrafted from premium full-grain leather, this tote combines functionality with refined aesthetics. Perfect for everyday elegance.',
    materials: 'Full-grain leather, Brass hardware',
    dimensions: '15 x 12 x 6 inches',
    colors: [
      { name: 'Cognac', hex: '#8B7355' },
      { name: 'Black', hex: '#000000' },
    ],
  },
  '4': {
    title: 'Celestial Gold Earrings',
    price: 265,
    images: [
      'https://images.unsplash.com/photo-1758995115555-766abbd9a491?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb2xkJTIwZWFycmluZ3MlMjBqZXdlbHJ5fGVufDF8fHx8MTc2OTg2ODIyNnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    ],
    description:
      'Delicate yet striking, these earrings feature a celestial-inspired design. Crafted in 14k gold with a lustrous finish.',
    materials: '14k Gold',
    dimensions: '1.2 x 0.8 inches',
    colors: [
      { name: 'Gold', hex: '#C5A059' },
      { name: 'Yellow Gold', hex: '#FFD700' },
    ],
  },
};

export function ProductDetailPage({ productId, onClose }: ProductDetailPageProps) {
  const product = productDetails[productId as keyof typeof productDetails];
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState(0);
  const [quantity, setQuantity] = useState(1);

  if (!product) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-[#F5F5F7]">
      {/* Close Button */}
      <button
        onClick={onClose}
        className="fixed top-8 right-20 z-10 w-12 h-12 bg-white rounded-full flex items-center justify-center hover:bg-[#0F0F0F] hover:text-white transition-all"
      >
        <X className="w-6 h-6" />
      </button>

      <div className="mx-auto px-20 py-16">
        <div className="grid grid-cols-2 gap-16">
          {/* Left: Images */}
          <div className="space-y-4">
            {/* Main Image */}
            <div className="aspect-[4/5] bg-white overflow-hidden">
              <ImageWithFallback
                src={product.images[selectedImage]}
                alt={product.title}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Thumbnail Images */}
            {product.images.length > 1 && (
              <div className="flex gap-4">
                {product.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`w-24 h-24 bg-white overflow-hidden border-2 transition-all ${
                      selectedImage === index
                        ? 'border-[#C5A059]'
                        : 'border-transparent hover:border-[#0F0F0F]/20'
                    }`}
                  >
                    <ImageWithFallback
                      src={image}
                      alt={`${product.title} ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Product Info */}
          <div className="space-y-8">
            <div>
              <div className="inline-block bg-[#C5A059] text-[#F5F5F7] px-3 py-1 text-xs tracking-wider mb-4">
                NEW
              </div>
              <h1 className="text-4xl text-[#0F0F0F] mb-4">{product.title}</h1>
              <p className="text-3xl text-[#0F0F0F]">${product.price}</p>
            </div>

            <div className="border-t border-b border-[#0F0F0F]/10 py-6">
              <p className="text-[#0F0F0F]/70 leading-relaxed">{product.description}</p>
            </div>

            {/* Color Selection */}
            <div>
              <h3 className="text-sm tracking-wider uppercase text-[#0F0F0F] mb-4">
                Color: {product.colors[selectedColor].name}
              </h3>
              <div className="flex gap-3">
                {product.colors.map((color, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedColor(index)}
                    className={`w-12 h-12 rounded-full border-2 transition-all ${
                      selectedColor === index
                        ? 'border-[#0F0F0F] scale-110'
                        : 'border-[#0F0F0F]/20 hover:border-[#0F0F0F]/40'
                    }`}
                    style={{ backgroundColor: color.hex }}
                  />
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div>
              <h3 className="text-sm tracking-wider uppercase text-[#0F0F0F] mb-4">Quantity</h3>
              <div className="flex items-center gap-4 border border-[#0F0F0F]/20 w-fit">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-4 hover:bg-[#0F0F0F]/5 transition-colors"
                >
                  <Minus className="w-4 h-4 text-[#0F0F0F]" />
                </button>
                <span className="text-lg text-[#0F0F0F] min-w-[2rem] text-center">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="p-4 hover:bg-[#0F0F0F]/5 transition-colors"
                >
                  <Plus className="w-4 h-4 text-[#0F0F0F]" />
                </button>
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-4">
              <button className="w-full bg-[#0F0F0F] text-[#F5F5F7] py-4 hover:bg-[#C5A059] transition-colors flex items-center justify-center gap-3 tracking-wider">
                <ShoppingBag className="w-5 h-5" />
                Add to Cart
              </button>
              <button className="w-full border-2 border-[#0F0F0F] text-[#0F0F0F] py-4 hover:bg-[#0F0F0F] hover:text-[#F5F5F7] transition-colors flex items-center justify-center gap-3 tracking-wider">
                <Heart className="w-5 h-5" />
                Add to Wishlist
              </button>
            </div>

            {/* Product Details */}
            <div className="space-y-4 pt-6 border-t border-[#0F0F0F]/10">
              <div>
                <h4 className="text-sm tracking-wider uppercase text-[#0F0F0F] mb-2">
                  Materials
                </h4>
                <p className="text-[#0F0F0F]/70 text-sm">{product.materials}</p>
              </div>
              <div>
                <h4 className="text-sm tracking-wider uppercase text-[#0F0F0F] mb-2">
                  Dimensions
                </h4>
                <p className="text-[#0F0F0F]/70 text-sm">{product.dimensions}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
