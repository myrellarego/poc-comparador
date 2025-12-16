import { Filter, ChevronDown, ChevronUp } from 'lucide-react';
import { trucks } from '../data/trucks';
import { useState } from 'react';

interface FilterPanelProps {
  filters: {
    category: string;
    brand: string;
    minPrice: number;
    maxPrice: number;
  };
  onFiltersChange: (filters: any) => void;
}

export function FilterPanel({ filters, onFiltersChange }: FilterPanelProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const brands = Array.from(new Set(trucks.map((t) => t.brand))).sort();
  const categories = [
    { value: 'leve', label: 'Leve' },
    { value: 'medio', label: 'Médio' },
    { value: 'pesado', label: 'Pesado' },
    { value: 'extra-pesado', label: 'Extra Pesado' },
  ];

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 mb-4 sm:mb-6">
      {/* Mobile Toggle Header */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full flex items-center justify-between p-4 sm:hidden"
      >
        <div className="flex items-center gap-2">
          <Filter className="w-5 h-5 text-gray-600" />
          <h2 className="text-gray-900">Filtros</h2>
        </div>
        {isExpanded ? (
          <ChevronUp className="w-5 h-5 text-gray-600" />
        ) : (
          <ChevronDown className="w-5 h-5 text-gray-600" />
        )}
      </button>

      {/* Desktop Header */}
      <div className="hidden sm:flex items-center gap-2 p-6 pb-4">
        <Filter className="w-5 h-5 text-gray-600" />
        <h2 className="text-gray-900">Filtros</h2>
      </div>

      {/* Filter Content */}
      <div className={`${isExpanded ? 'block' : 'hidden'} sm:block px-4 pb-4 sm:px-6 sm:pb-6`}>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Category Filter */}
          <div>
            <label className="block text-sm text-gray-700 mb-2">Categoria</label>
            <select
              value={filters.category}
              onChange={(e) => onFiltersChange({ ...filters, category: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-gray-900 bg-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">Todas</option>
              {categories.map((cat) => (
                <option key={cat.value} value={cat.value}>
                  {cat.label}
                </option>
              ))}
            </select>
          </div>

          {/* Brand Filter */}
          <div>
            <label className="block text-sm text-gray-700 mb-2">Marca</label>
            <select
              value={filters.brand}
              onChange={(e) => onFiltersChange({ ...filters, brand: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-gray-900 bg-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">Todas</option>
              {brands.map((brand) => (
                <option key={brand} value={brand}>
                  {brand}
                </option>
              ))}
            </select>
          </div>

          {/* Price Range */}
          <div className="sm:col-span-2">
            <label className="block text-sm text-gray-700 mb-2">
              Preço: {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', minimumFractionDigits: 0 }).format(filters.minPrice)} - {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', minimumFractionDigits: 0 }).format(filters.maxPrice)}
            </label>
            <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
              <div className="flex-1">
                <p className="text-xs text-gray-500 mb-1">Mínimo</p>
                <input
                  type="range"
                  min="0"
                  max="1000000"
                  step="50000"
                  value={filters.minPrice}
                  onChange={(e) => onFiltersChange({ ...filters, minPrice: Number(e.target.value) })}
                  className="w-full"
                />
              </div>
              <div className="flex-1">
                <p className="text-xs text-gray-500 mb-1">Máximo</p>
                <input
                  type="range"
                  min="0"
                  max="1000000"
                  step="50000"
                  value={filters.maxPrice}
                  onChange={(e) => onFiltersChange({ ...filters, maxPrice: Number(e.target.value) })}
                  className="w-full"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Clear Filters */}
        <div className="mt-4 pt-4 border-t border-gray-200">
          <button
            onClick={() =>
              onFiltersChange({
                category: 'all',
                brand: 'all',
                minPrice: 0,
                maxPrice: 1000000,
              })
            }
            className="text-sm text-blue-600 hover:text-blue-700"
          >
            Limpar todos os filtros
          </button>
        </div>
      </div>
    </div>
  );
}