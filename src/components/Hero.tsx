import { ArrowRight } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface HeroProps {
  onExploreClick: () => void;
}

export function Hero({ onExploreClick }: HeroProps) {
  return (
    <section className="bg-[#F5F5F7]">
      <div className="mx-auto px-20 py-24">
        <div className="grid grid-cols-2 gap-16 items-center">
          {/* Left: Text Stack */}
          <div className="space-y-8">
            <h2 className="text-6xl text-[#0F0F0F] leading-tight">
              Timeless Elegance,
              <br />
              <span className="text-[#C5A059]">Crafted for You</span>
            </h2>
            <p className="text-lg text-[#0F0F0F]/70 max-w-md leading-relaxed">
              Discover our curated collection of handcrafted accessories that blend modern sophistication with artisanal excellence.
            </p>
            <button
              onClick={onExploreClick}
              className="group inline-flex items-center gap-3 bg-[#0F0F0F] text-[#F5F5F7] px-8 py-4 hover:bg-[#C5A059] transition-all duration-300"
            >
              <span className="tracking-wider">Explore Collection</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Right: Lifestyle Image */}
          <div className="aspect-[4/5] overflow-hidden">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1604242692760-2f7b0c26856d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBqZXdlbHJ5JTIwbGlmZXN0eWxlJTIwd29tYW58ZW58MXx8fHwxNzY5ODkwMDYzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Luxury jewelry lifestyle"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
