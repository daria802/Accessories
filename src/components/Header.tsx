import { Search, User, Heart, ShoppingBag } from 'lucide-react';

interface HeaderProps {
  wishlistCount: number;
  onCartClick: () => void;
}

export function Header({ wishlistCount, onCartClick }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 bg-[#F5F5F7] border-b border-[#0F0F0F]/10">
      <div className="mx-auto px-20">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex-1">
            <h1 className="text-[#0F0F0F] text-xl tracking-[0.125rem] uppercase">
              Aura Accessories
            </h1>
          </div>

          {/* Navigation */}
          <nav className="flex-1 flex justify-center">
            <ul className="flex items-center gap-8">
              {['New', 'Jewelry', 'Watches', 'Leather', 'Blog', 'About'].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-[#0F0F0F] text-sm tracking-wide hover:text-[#C5A059] transition-colors"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Icon Group */}
          <div className="flex-1 flex items-center justify-end gap-6">
            <button className="text-[#0F0F0F] hover:text-[#C5A059] transition-colors">
              <Search className="w-5 h-5" />
            </button>
            <button className="text-[#0F0F0F] hover:text-[#C5A059] transition-colors">
              <User className="w-5 h-5" />
            </button>
            <button className="relative text-[#0F0F0F] hover:text-[#C5A059] transition-colors">
              <Heart className="w-5 h-5" />
              {wishlistCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-[#C5A059] text-[#F5F5F7] text-xs w-5 h-5 rounded-full flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </button>
            <button
              onClick={onCartClick}
              className="text-[#0F0F0F] hover:text-[#C5A059] transition-colors"
            >
              <ShoppingBag className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
