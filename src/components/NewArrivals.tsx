import { ProductCard } from './ProductCard';

interface Product {
  id: string;
  title: string;
  price: number;
  image: string;
  hoverImage?: string;
  colors: string[];
  isNew: boolean;
}

interface NewArrivalsProps {
  onProductClick: (productId: string) => void;
}

const products: Product[] = [
  {
    id: '1',
    title: 'Ethereal Gold Necklace',
    price: 345,
    image: 'https://images.unsplash.com/photo-1611012756377-05e2e4269fa3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb2xkJTIwbmVja2xhY2UlMjBqZXdlbHJ5fGVufDF8fHx8MTc2OTg4NjU3Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    hoverImage: 'https://images.unsplash.com/photo-1602752250055-5ebb552fc3ae?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZW5kYW50JTIwbmVja2xhY2UlMjBsdXh1cnl8ZW58MXx8fHwxNzY5ODkwMDY1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    colors: ['#C5A059', '#E5E5E5', '#D4AF37'],
    isNew: true,
  },
  {
    id: '2',
    title: 'Heritage Leather Watch',
    price: 489,
    image: 'https://images.unsplash.com/photo-1636289141131-389e44e981c0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjB3YXRjaCUyMGFjY2Vzc29yaWVzfGVufDF8fHx8MTc2OTg1MjA0N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    colors: ['#8B4513', '#000000', '#2C3E50'],
    isNew: true,
  },
  {
    id: '3',
    title: 'Artisan Leather Tote',
    price: 425,
    image: 'https://images.unsplash.com/photo-1760624294469-550753ec203a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsZWF0aGVyJTIwYmFnJTIwYWNjZXNzb3JpZXN8ZW58MXx8fHwxNzY5ODkwMDY0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    colors: ['#8B7355', '#000000', '#654321'],
    isNew: true,
  },
  {
    id: '4',
    title: 'Celestial Gold Earrings',
    price: 265,
    image: 'https://images.unsplash.com/photo-1758995115555-766abbd9a491?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb2xkJTIwZWFycmluZ3MlMjBqZXdlbHJ5fGVufDF8fHx8MTc2OTg2ODIyNnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    hoverImage: 'https://images.unsplash.com/photo-1629587424599-ee8806a66127?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBicmFjZWxldCUyMGdvbGR8ZW58MXx8fHwxNzY5ODgwOTY2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    colors: ['#C5A059', '#FFD700'],
    isNew: true,
  },
];

export function NewArrivals({ onProductClick }: NewArrivalsProps) {
  return (
    <section className="bg-white py-24">
      <div className="mx-auto px-20">
        <h2 className="text-4xl text-[#0F0F0F] mb-16 text-center tracking-wide">
          The Latest Arrivals
        </h2>

        <div className="grid grid-cols-4 gap-8">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              {...product}
              onClick={() => onProductClick(product.id)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
