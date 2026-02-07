import { useState } from 'react';
import { Heart } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface ProductCardProps {
  id: string;
  title: string;
  price: number;
  image: string;
  hoverImage?: string;
  colors: string[];
  isNew?: boolean;
  onClick: () => void;
}

export function ProductCard({
  title,
  price,
  image,
  hoverImage,
  colors,
  isNew,
  onClick,
}: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [isLiked, setIsLiked] = useState(false);

  return (
    <div
      className="group relative cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onClick}
    >
      {/* Image Container */}
      <div className="relative aspect-[4/5] bg-[#F5F5F7] overflow-hidden mb-4">
        <ImageWithFallback
          src={isHovered && hoverImage ? hoverImage : image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        
        {/* New Label */}
        {isNew && (
          <div className="absolute top-4 left-4 bg-[#C5A059] text-[#F5F5F7] px-3 py-1 text-xs tracking-wider">
            NEW
          </div>
        )}

        {/* Heart Icon */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            setIsLiked(!isLiked);
          }}
          className="absolute top-4 right-4 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white transition-all"
        >
          <Heart
            className={`w-5 h-5 transition-all ${
              isLiked
                ? 'fill-[#C5A059] text-[#C5A059] scale-110'
                : 'text-[#0F0F0F] scale-100'
            }`}
          />
        </button>

        {/* Quick View Button - Shows on Hover */}
        <div
          className={`absolute bottom-0 left-0 right-0 bg-[#0F0F0F] text-[#F5F5F7] text-center py-4 tracking-wider transition-all duration-300 ${
            isHovered ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'
          }`}
        >
          Quick View
        </div>
      </div>

      {/* Product Info */}
      <div className="space-y-2">
        <h3 className="text-[#0F0F0F] text-sm tracking-wide">{title}</h3>
        <p className="text-[#0F0F0F]">${price}</p>

        {/* Color Swatches */}
        <div className="flex gap-2 pt-1">
          {colors.map((color, index) => (
            <div
              key={index}
              className="w-5 h-5 rounded-full border border-[#0F0F0F]/20"
              style={{ backgroundColor: color }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
