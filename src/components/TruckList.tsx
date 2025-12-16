import { trucks } from '../data/trucks';
import { TruckCard } from './TruckCard';

interface TruckListProps {
  selectedTrucks: string[];
  onSelectTruck: (truckId: string) => void;
  filters: {
    category: string;
    brand: string;
    minPrice: number;
    maxPrice: number;
  };
}

export function TruckList({ selectedTrucks, onSelectTruck, filters }: TruckListProps) {
  const filteredTrucks = trucks.filter((truck) => {
    if (filters.category !== 'all' && truck.category !== filters.category) {
      return false;
    }
    if (filters.brand !== 'all' && truck.brand !== filters.brand) {
      return false;
    }
    if (truck.price < filters.minPrice || truck.price > filters.maxPrice) {
      return false;
    }
    return true;
  });

  return (
    <div>
      <div className="mb-4">
        <p className="text-sm sm:text-base text-gray-600">
          {filteredTrucks.length} caminhão(ões) encontrado(s)
        </p>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {filteredTrucks.map((truck) => (
          <TruckCard
            key={truck.id}
            truck={truck}
            isSelected={selectedTrucks.includes(truck.id)}
            onSelect={onSelectTruck}
            isMaxSelected={selectedTrucks.length >= 3 && !selectedTrucks.includes(truck.id)}
          />
        ))}
      </div>
    </div>
  );
}