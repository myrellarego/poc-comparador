import { useState } from 'react';
import { TruckList } from './components/TruckList';
import { TruckComparison } from './components/TruckComparison';
import { FilterPanel } from './components/FilterPanel';
import { CalculatorSection } from './components/CalculatorSection';
import { Truck } from 'lucide-react';

export interface TruckModel {
  id: string;
  brand: string;
  model: string;
  year: number;
  imageUrl: string;
  price: number;
  specs: {
    engine: string;
    power: string;
    torque: string;
    transmission: string;
    fuelType: string;
    capacity: string;
    wheelbase: string;
    gvw: string;
    fuelConsumption: string;
    cabType: string;
  };
  category: 'leve' | 'medio' | 'pesado' | 'extra-pesado';
}

export interface CalculatorResults {
  costPerKm: {
    fuelCostPerKm: number;
    maintenanceCostPerKm: number;
    insuranceCostPerKm: number;
    otherCostPerKm: number;
    totalCostPerKm: number;
  };
  fuelCost: {
    litersNeeded: number;
    costPerTrip: number;
    totalCost: number;
    totalDistance: number;
    totalLiters: number;
  };
  roi: {
    monthlyProfit: number;
    investmentAmount: number;
    monthsToROI: number;
    yearsToROI: number;
    annualProfit: number;
    roiPercentage: number;
  };
}

export default function App() {
  const [selectedTrucks, setSelectedTrucks] = useState<string[]>([]);
  const [filters, setFilters] = useState({
    category: 'all',
    brand: 'all',
    minPrice: 0,
    maxPrice: 1000000,
  });
  const [calculatorResults, setCalculatorResults] = useState<CalculatorResults>({
    costPerKm: {
      fuelCostPerKm: 0,
      maintenanceCostPerKm: 0,
      insuranceCostPerKm: 0,
      otherCostPerKm: 0,
      totalCostPerKm: 0,
    },
    fuelCost: {
      litersNeeded: 0,
      costPerTrip: 0,
      totalCost: 0,
      totalDistance: 0,
      totalLiters: 0,
    },
    roi: {
      monthlyProfit: 0,
      investmentAmount: 0,
      monthsToROI: 0,
      yearsToROI: 0,
      annualProfit: 0,
      roiPercentage: 0,
    },
  });

  const handleSelectTruck = (truckId: string) => {
    if (selectedTrucks.includes(truckId)) {
      setSelectedTrucks(selectedTrucks.filter(id => id !== truckId));
    } else if (selectedTrucks.length < 3) {
      setSelectedTrucks([...selectedTrucks, truckId]);
    }
  };

  const handleClearComparison = () => {
    setSelectedTrucks([]);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-4 sm:py-6">
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="bg-blue-600 p-2 sm:p-3 rounded-lg">
              <Truck className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
            </div>
            <div>
              <h1 className="text-gray-900">Comparador de Caminhões</h1>
              <p className="text-gray-600 hidden sm:block">Compare especificações e encontre o caminhão ideal</p>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-4 sm:py-8">
        {/* Comparison Bar */}
        {selectedTrucks.length > 0 && (
          <div className="bg-blue-600 text-white p-3 sm:p-4 rounded-lg mb-4 sm:mb-6 shadow-lg sticky top-16 sm:top-20 z-10">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div>
                <p className="text-blue-100">
                  {selectedTrucks.length} caminhão(ões) selecionado(s)
                </p>
                <p className="text-xs sm:text-sm text-blue-200">
                  Máximo de 3 caminhões
                </p>
              </div>
              <div className="flex gap-2 sm:gap-3 w-full sm:w-auto">
                <button
                  onClick={handleClearComparison}
                  className="flex-1 sm:flex-none px-3 sm:px-4 py-2 bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors text-sm"
                >
                  Limpar
                </button>
                {selectedTrucks.length >= 2 && (
                  <a
                    href="#comparison"
                    className="flex-1 sm:flex-none px-3 sm:px-4 py-2 bg-white text-blue-600 hover:bg-blue-50 rounded-lg transition-colors text-sm text-center"
                  >
                    Ver Comparação
                  </a>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Filters */}
        <FilterPanel filters={filters} onFiltersChange={setFilters} />

        {/* Calculators */}
        <CalculatorSection onResultsChange={setCalculatorResults} />

        {/* Truck List */}
        <TruckList
          selectedTrucks={selectedTrucks}
          onSelectTruck={handleSelectTruck}
          filters={filters}
        />

        {/* Comparison Section */}
        {selectedTrucks.length >= 2 && (
          <div id="comparison" className="mt-12">
            <TruckComparison 
              selectedTruckIds={selectedTrucks} 
              calculatorResults={calculatorResults}
            />
          </div>
        )}
      </div>
    </div>
  );
}