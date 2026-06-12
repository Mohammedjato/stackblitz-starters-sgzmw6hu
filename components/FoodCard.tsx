'use client';

import { Dish } from '../app/data/dishes';
import { useCartStore } from '../store/useCartStore';

interface FoodCardProps {
  dish: Dish;
}

export default function FoodCard({ dish }: FoodCardProps) {
  const addToCart = useCartStore((state) => state.addToCart);

  return (
    <div
      onClick={() => addToCart(dish)}
      className="group relative bg-[#1F1D2B] border border-border-line/10 rounded-2xl p-4 flex flex-col items-center text-center cursor-pointer mt-8 
                 transition-all duration-300 ease-out 
                 hover:-translate-y-3 hover:bg-[#252836] hover:border-brand-orange/30 hover:shadow-xl hover:shadow-brand-orange/5"
    >
      {/* DISH IMAGE */}
      <div className="relative -mt-14 mb-3 drop-shadow-2xl">
        <img
          src={dish.image}
          alt={dish.name}
          className="w-28 h-28 rounded-full object-cover 
                     transition-transform duration-500 ease-out 
                     group-hover:scale-110 group-hover:rotate-6"
        />
        <div className="absolute inset-0 rounded-full bg-brand-orange/10 scale-75 opacity-0 blur-md transition-all duration-300 group-hover:scale-110 group-hover:opacity-100" />
      </div>

      {/* DISH TEXT INFORMATION */}
      <div className="flex flex-col gap-2 flex-1 w-full">
        <h3 className="text-xs font-bold text-text-light line-clamp-2 px-1 group-hover:text-brand-orange transition-colors duration-200">
          {dish.name}
        </h3>
        
        <p className="text-xs text-text-light font-semibold mt-auto">
          ${dish.price.toFixed(2)}
        </p>
        
        <p className="text-[11px] text-text-muted font-medium">
          {dish.availableItems} Bowls available
        </p>
      </div>

      {/* HOVER OVERLAY BUTTON */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 opacity-0 translate-y-1 scale-95 transition-all duration-300 pointer-events-none group-hover:opacity-100 group-hover:translate-y-0 group-hover:scale-100">
        <span className="bg-brand-orange/10 border border-brand-orange/30 text-brand-orange text-[10px] font-bold px-3 py-1 rounded-full whitespace-nowrap">
          + Add to Cart
        </span>
      </div>
    </div>
  );
}