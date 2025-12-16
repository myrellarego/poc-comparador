import { Check, Gauge, Fuel, Weight, Calendar } from 'lucide-react';
import { TruckModel } from '../App';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface TruckCardProps {
  truck: TruckModel;
  isSelected: boolean;
  onSelect: (truckId: string) => void;
  isMaxSelected: boolean;
}

export function TruckCard({ truck, isSelected, onSelect, isMaxSelected }: TruckCardProps) {
  return (
    <div
      className={`bg-white rounded-xl shadow-sm border-2 transition-all hover:shadow-md ${
        isSelected ? 'border-blue-600 ring-2 ring-blue-200' : 'border-gray-200'
      }`}
    >
      {/* Image */}
      <div className="relative h-40 sm:h-48 bg-gray-100 rounded-t-xl overflow-hidden">
        <ImageWithFallback
          src={truck.imageUrl}
          alt={`${truck.brand} ${truck.model}`}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-2 sm:top-3 right-2 sm:right-3">
          <span className="px-2 sm:px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-xs text-gray-700">
            {truck.year}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 sm:p-5">
        {/* Brand & Model */}
        <div className="mb-3">
          <p className="text-xs sm:text-sm text-gray-600">{truck.brand}</p>
          <h3 className="text-gray-900">{truck.model}</h3>
        </div>

        {/* Price */}
        <div className="mb-4 pb-4 border-b border-gray-200">
          <p className="text-blue-600">
            {new Intl.NumberFormat('pt-BR', {
              style: 'currency',
              currency: 'BRL',
              minimumFractionDigits: 0,
            }).format(truck.price)}
          </p>
        </div>

        {/* Quick Specs */}
        <div className="space-y-2 mb-4">
          <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-600">
            <Gauge className="w-4 h-4 text-gray-400 flex-shrink-0" />
            <span>{truck.specs.power}</span>
          </div>
          <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-600">
            <Weight className="w-4 h-4 text-gray-400 flex-shrink-0" />
            <span>{truck.specs.capacity}</span>
          </div>
          <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-600">
            <Fuel className="w-4 h-4 text-gray-400 flex-shrink-0" />
            <span>{truck.specs.fuelConsumption}</span>
          </div>
        </div>

        {/* Category Badge */}
        <div className="mb-4">
          <span className="inline-block px-2 sm:px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs">
            {truck.category.charAt(0).toUpperCase() + truck.category.slice(1)}
          </span>
        </div>

        {/* Select Button */}
        <button
          onClick={() => onSelect(truck.id)}
          disabled={isMaxSelected}
          className={`w-full py-2.5 rounded-lg transition-all flex items-center justify-center gap-2 text-sm ${
            isSelected
              ? 'bg-blue-600 text-white hover:bg-blue-700'
              : isMaxSelected
              ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          {isSelected && <Check className="w-4 h-4" />}
          {isSelected ? 'Selecionado' : isMaxSelected ? 'Limite atingido' : 'Selecionar'}
        </button>
      </div>
    </div>
  );
}