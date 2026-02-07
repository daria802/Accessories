import { ArrowRight } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-[#0F0F0F] text-[#F5F5F7] py-16">
      <div className="mx-auto px-20">
        <div className="grid grid-cols-4 gap-12 mb-16">
          {/* Company Info */}
          <div className="space-y-4">
            <h3 className="tracking-[0.125rem] uppercase mb-6">Aura Accessories</h3>
            <p className="text-[#F5F5F7]/60 text-sm leading-relaxed">
              Timeless accessories crafted with precision and passion.
            </p>
            <p className="text-[#F5F5F7]/60 text-sm">
              © 2026 Aura Accessories.
              <br />
              All rights reserved.
            </p>
          </div>

          {/* Shop Categories */}
          <div>
            <h4 className="text-sm tracking-wider uppercase mb-6 text-[#C5A059]">Shop</h4>
            <ul className="space-y-3">
              {['New Arrivals', 'Jewelry', 'Watches', 'Leather Goods', 'Gift Cards', 'Sale'].map(
                (item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="text-[#F5F5F7]/60 text-sm hover:text-[#C5A059] transition-colors"
                    >
                      {item}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-sm tracking-wider uppercase mb-6 text-[#C5A059]">Information</h4>
            <ul className="space-y-3">
              {[
                'About Us',
                'Contact',
                'Shipping & Returns',
                'Privacy Policy',
                'Terms of Service',
                'Care Guide',
              ].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-[#F5F5F7]/60 text-sm hover:text-[#C5A059] transition-colors"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-sm tracking-wider uppercase mb-6 text-[#C5A059]">Newsletter</h4>
            <p className="text-[#F5F5F7]/60 text-sm mb-6">
              Subscribe to receive updates, access to exclusive deals, and more.
            </p>
            <div className="relative">
              <input
                type="email"
                placeholder="Your email address"
                className="w-full bg-transparent border border-[#F5F5F7]/20 px-4 py-3 text-sm text-[#F5F5F7] placeholder:text-[#F5F5F7]/40 focus:outline-none focus:border-[#C5A059] transition-colors"
              />
              <button className="absolute right-3 top-1/2 -translate-y-1/2 text-[#C5A059] hover:text-[#F5F5F7] transition-colors">
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
