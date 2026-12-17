import React, { useState } from 'react';
import { Utensils } from 'lucide-react';
import { CulinaryDish } from '../data/countries';

interface DishCardProps {
  dish: CulinaryDish;
}

export const DishCard: React.FC<DishCardProps> = ({ dish }) => {
  const [imgError, setImgError] = useState(false);

  return (
    <article className="glass-surface overflow-hidden rounded-xl grid grid-cols-1 lg:grid-cols-12 items-stretch">
      <div className="relative min-h-[280px] sm:min-h-[360px] lg:col-span-7 lg:min-h-[430px] overflow-hidden border-b border-white/10 lg:border-b-0 lg:border-r bg-[#12121A]">
        {!imgError ? (
          <img
            src={dish.image}
            alt={dish.imageAlt}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover editorial-image-grade"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#191924] to-[#0A0A0F] p-6 text-center">
            <Utensils className="h-7 w-7 text-[#D4AF37]/70" aria-hidden="true" />
            <span className="font-serif text-xl text-[#F5F2EB]/80">{dish.name}</span>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0F]/45 via-transparent to-transparent" />
      </div>

      <div className="flex flex-col justify-between gap-6 p-6 sm:p-8 lg:col-span-5 lg:p-10">
        <div className="space-y-4">
          <p className="text-[11px] font-medium tracking-[0.16em] text-[#F5F2EB]/55">
            {dish.originNote}
          </p>
          <h3 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-[#F5F2EB]">
            {dish.name}
          </h3>

          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-[#D4AF37]">
            {dish.flavorTags.map((tag, idx) => (
              <React.Fragment key={tag}>
                <span>{tag}</span>
                {idx < dish.flavorTags.length - 1 && (
                  <span aria-hidden="true" className="text-[#F5F2EB]/30">
                    ·
                  </span>
                )}
              </React.Fragment>
            ))}
          </div>

          <p className="text-sm sm:text-base leading-relaxed text-[#F5F2EB]/80">
            {dish.description}
          </p>
        </div>

        <div className="space-y-4 border-t border-white/10 pt-5">
          <div className="space-y-1.5">
            <span className="block text-[11px] font-medium tracking-[0.14em] text-[#D4AF37]">
              Signature Elements
            </span>
            <p className="text-xs sm:text-sm leading-relaxed text-[#F5F2EB]/72">
              {dish.ingredients.join(' · ')}
            </p>
          </div>

          <div className="space-y-1.5 border-t border-white/10 pt-4">
            <span className="block text-[11px] font-medium tracking-[0.14em] text-[#D4AF37]">
              Table Ritual
            </span>
            <p className="text-xs sm:text-sm leading-relaxed text-[#F5F2EB]/72">
              {dish.servingRitual}
            </p>
          </div>
        </div>
      </div>
    </article>
  );
};
