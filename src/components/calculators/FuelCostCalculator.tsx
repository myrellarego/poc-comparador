import { useState, useEffect } from 'react';
import { Fuel } from 'lucide-react';

interface FuelCostCalculatorProps {
  onResultChange: (result: {
    litersNeeded: number;
    costPerTrip: number;
    totalCost: number;
    totalDistance: number;
    totalLiters: number;
  }) => void;
}

export function FuelCostCalculator({ onResultChange }: FuelCostCalculatorProps) {
  const [distance, setDistance] = useState('500');
  const [fuelPrice, setFuelPrice] = useState('6.50');
  const [consumption, setConsumption] = useState('3.5');
  const [trips, setTrips] = useState('20');

  useEffect(() => {
    const dist = parseFloat(distance) || 0;
    const price = parseFloat(fuelPrice) || 0;
    const cons = parseFloat(consumption) || 1;
    const numTrips = parseFloat(trips) || 1;

    const litersNeeded = dist / cons;
    const costPerTrip = litersNeeded * price;
    const totalCost = costPerTrip * numTrips;
    const totalDistance = dist * numTrips;
    const totalLiters = litersNeeded * numTrips;

    onResultChange({
      litersNeeded,
      costPerTrip,
      totalCost,
      totalDistance,
      totalLiters,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [distance, fuelPrice, consumption, trips]);

  const result = (() => {
    const dist = parseFloat(distance) || 0;
    const price = parseFloat(fuelPrice) || 0;
    const cons = parseFloat(consumption) || 1;
    const numTrips = parseFloat(trips) || 1;

    const litersNeeded = dist / cons;
    const costPerTrip = litersNeeded * price;
    const totalCost = costPerTrip * numTrips;
    const totalDistance = dist * numTrips;
    const totalLiters = litersNeeded * numTrips;

    return {
      litersNeeded,
      costPerTrip,
      totalCost,
      totalDistance,
      totalLiters,
    };
  })();

  return (
    <div>
      <h3 className="text-gray-900 mb-4 flex items-center gap-2">
        <Fuel className="w-5 h-5 text-green-600" />
        Calculadora de Gasto com Combustível
      </h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
        <div>
          <label className="block text-sm text-gray-700 mb-2">
            Distância por Viagem (km)
          </label>
          <input
            type="number"
            step="1"
            value={distance}
            onChange={(e) => setDistance(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
            placeholder="1000"
          />
        </div>

        <div>
          <label className="block text-sm text-gray-700 mb-2">
            Preço do Combustível (R$/litro)
          </label>
          <input
            type="number"
            step="0.01"
            value={fuelPrice}
            onChange={(e) => setFuelPrice(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
            placeholder="6.50"
          />
        </div>

        <div>
          <label className="block text-sm text-gray-700 mb-2">
            Consumo do Caminhão (km/litro)
          </label>
          <input
            type="number"
            step="0.1"
            value={consumption}
            onChange={(e) => setConsumption(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
            placeholder="3.5"
          />
        </div>

        <div>
          <label className="block text-sm text-gray-700 mb-2">
            Número de Viagens
          </label>
          <input
            type="number"
            step="1"
            value={trips}
            onChange={(e) => setTrips(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
            placeholder="1"
          />
        </div>
      </div>

      {/* Results */}
      <div className="bg-white rounded-lg p-4 border border-gray-200">
        <h4 className="text-gray-900 mb-3">Resultado</h4>
        <div className="space-y-2">
          <div className="flex justify-between items-center py-2 border-b border-gray-100">
            <span className="text-sm text-gray-600">Litros por Viagem</span>
            <span className="text-gray-900">
              {result.litersNeeded.toFixed(2)} L
            </span>
          </div>
          <div className="flex justify-between items-center py-2 border-b border-gray-100">
            <span className="text-sm text-gray-600">Custo por Viagem</span>
            <span className="text-gray-900">
              R$ {result.costPerTrip.toFixed(2)}
            </span>
          </div>
          <div className="flex justify-between items-center py-2 border-b border-gray-100">
            <span className="text-sm text-gray-600">Distância Total</span>
            <span className="text-gray-900">
              {result.totalDistance.toLocaleString('pt-BR')} km
            </span>
          </div>
          <div className="flex justify-between items-center py-2 border-b border-gray-100">
            <span className="text-sm text-gray-600">Total de Litros</span>
            <span className="text-gray-900">
              {result.totalLiters.toFixed(2)} L
            </span>
          </div>
          <div className="flex justify-between items-center py-3 bg-green-50 rounded-lg px-3 mt-3">
            <span className="text-green-900">Custo Total de Combustível</span>
            <span className="text-green-900">
              R$ {result.totalCost.toFixed(2)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}