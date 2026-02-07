import { X, Minus, Plus, ShoppingBag } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface CartItem {
  id: string;
  title: string;
  price: number;
  image: string;
  quantity: number;
  color: string;
}

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

const mockCartItems: CartItem[] = [
  {
    id: '1',
    title: 'Ethereal Gold Necklace',
    price: 345,
    image: 'https://images.unsplash.com/photo-1611012756377-05e2e4269fa3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb2xkJTIwbmVja2xhY2UlMjBqZXdlbHJ5fGVufDF8fHx8MTc2OTg4NjU3Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    quantity: 1,
    color: 'Gold',
  },
];

export function CartDrawer({ isOpen, onClose }: CartDrawerProps) {
  const subtotal = mockCartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <>
      {/* Overlay */}
      <div
        className={`fixed inset-0 bg-[#0F0F0F]/50 backdrop-blur-sm z-50 transition-opacity duration-300 ${
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
      />

      {/* Drawer */}
      <div
        className={`fixed right-0 top-0 h-full w-[480px] bg-[#F5F5F7] z-50 shadow-2xl transition-transform duration-300 flex flex-col ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-[#0F0F0F]/10">
          <div className="flex items-center gap-3">
            <ShoppingBag className="w-5 h-5 text-[#0F0F0F]" />
            <h2 className="text-xl text-[#0F0F0F] tracking-wide">Shopping Cart</h2>
          </div>
          <button
            onClick={onClose}
            className="text-[#0F0F0F] hover:text-[#C5A059] transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-6">
          {mockCartItems.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <ShoppingBag className="w-16 h-16 text-[#0F0F0F]/20 mb-4" />
              <p className="text-[#0F0F0F]/60">Your cart is empty</p>
            </div>
          ) : (
            <div className="space-y-6">
              {mockCartItems.map((item) => (
                <div key={item.id} className="flex gap-4">
                  <div className="w-24 h-24 bg-white overflow-hidden flex-shrink-0">
                    <ImageWithFallback
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="text-[#0F0F0F] text-sm mb-1">{item.title}</h3>
                      <p className="text-[#0F0F0F]/60 text-xs">{item.color}</p>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3 border border-[#0F0F0F]/20">
                        <button className="p-2 hover:bg-[#0F0F0F]/5 transition-colors">
                          <Minus className="w-3 h-3 text-[#0F0F0F]" />
                        </button>
                        <span className="text-sm text-[#0F0F0F]">{item.quantity}</span>
                        <button className="p-2 hover:bg-[#0F0F0F]/5 transition-colors">
                          <Plus className="w-3 h-3 text-[#0F0F0F]" />
                        </button>
                      </div>
                      <p className="text-[#0F0F0F]">${item.price}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {mockCartItems.length > 0 && (
          <div className="border-t border-[#0F0F0F]/10 p-6 space-y-4">
            <div className="flex items-center justify-between text-lg">
              <span className="text-[#0F0F0F]/60">Subtotal</span>
              <span className="text-[#0F0F0F]">${subtotal}</span>
            </div>
            <p className="text-xs text-[#0F0F0F]/60 text-center">
              Shipping and taxes calculated at checkout
            </p>
            <button className="w-full bg-[#0F0F0F] text-[#F5F5F7] py-4 hover:bg-[#C5A059] transition-colors tracking-wider">
              Checkout
            </button>
          </div>
        )}
      </div>
    </>
  );
}
