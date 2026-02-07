import { ImageWithFallback } from './figma/ImageWithFallback';

export function AboutBrand() {
  return (
    <section className="bg-[#F5F5F7] py-24">
      <div className="mx-auto px-20">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h2 className="text-4xl text-[#0F0F0F] tracking-wide">
            Craftsmanship First
          </h2>
          
          <div className="aspect-[16/9] overflow-hidden mb-8">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1715374033196-0ff662284a7e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmFmdHNtYW5zaGlwJTIwamV3ZWxyeSUyMG1ha2luZ3xlbnwxfHx8fDE3Njk4OTAwNjZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Jewelry craftsmanship"
              className="w-full h-full object-cover"
            />
          </div>

          <p className="text-lg text-[#0F0F0F]/70 leading-relaxed max-w-2xl mx-auto">
            Every piece in our collection tells a story of dedication and artistry. We partner with master artisans who honor traditional techniques while embracing modern design. Our commitment to ethical sourcing ensures that each accessory is not only beautiful but also responsibly made.
          </p>

          <p className="text-lg text-[#0F0F0F]/70 leading-relaxed max-w-2xl mx-auto">
            From hand-selected materials to meticulous finishing touches, we believe that true luxury lies in the details. Each item is crafted with care, designed to be treasured for generations.
          </p>
        </div>
      </div>
    </section>
  );
}
