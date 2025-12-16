import { useState, useEffect } from 'react';
import { Calculator } from 'lucide-react';

interface CostPerKmCalculatorProps {
  onResultChange: (result: {
    fuelCostPerKm: number;
    maintenanceCostPerKm: number;
    insuranceCostPerKm: number;
    otherCostPerKm: number;
    totalCostPerKm: number;
  }) => void;
}

export function CostPerKmCalculator({ onResultChange }: CostPerKmCalculatorProps) {
  const [fuelPrice, setFuelPrice] = useState('6.50');
  const [consumption, setConsumption] = useState('3.5');
  const [maintenanceCost, setMaintenanceCost] = useState('5000');
  const [kmPerMonth, setKmPerMonth] = useState('10000');
  const [insuranceCost, setInsuranceCost] = useState('3000');
  const [otherCosts, setOtherCosts] = useState('2000');

  useEffect(() => {
    const fuel = parseFloat(fuelPrice) || 0;
    const cons = parseFloat(consumption) || 1;
    const maint = parseFloat(maintenanceCost) || 0;
    const km = parseFloat(kmPerMonth) || 1;
    const insurance = parseFloat(insuranceCost) || 0;
    const other = parseFloat(otherCosts) || 0;

    const fuelCostPerKm = fuel / cons;
    const maintenanceCostPerKm = maint / km;
    const insuranceCostPerKm = insurance / km;
    const otherCostPerKm = other / km;

    const totalCostPerKm = fuelCostPerKm + maintenanceCostPerKm + insuranceCostPerKm + otherCostPerKm;

    onResultChange({
      fuelCostPerKm,
      maintenanceCostPerKm,
      insuranceCostPerKm,
      otherCostPerKm,
      totalCostPerKm,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fuelPrice, consumption, maintenanceCost, kmPerMonth, insuranceCost, otherCosts]);

  const result = (() => {
    const fuel = parseFloat(fuelPrice) || 0;
    const cons = parseFloat(consumption) || 1;
    const maint = parseFloat(maintenanceCost) || 0;
    const km = parseFloat(kmPerMonth) || 1;
    const insurance = parseFloat(insuranceCost) || 0;
    const other = parseFloat(otherCosts) || 0;

    const fuelCostPerKm = fuel / cons;
    const maintenanceCostPerKm = maint / km;
    const insuranceCostPerKm = insurance / km;
    const otherCostPerKm = other / km;

    const totalCostPerKm = fuelCostPerKm + maintenanceCostPerKm + insuranceCostPerKm + otherCostPerKm;

    return {
      fuelCostPerKm,
      maintenanceCostPerKm,
      insuranceCostPerKm,
      otherCostPerKm,
      totalCostPerKm,
    };
  })();

  return (
    <div>
      <h3 className="text-gray-900 mb-4 flex items-center gap-2">
        <Calculator className="w-5 h-5 text-green-600" />
        Calculadora de Custo por KM
      </h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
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
            Consumo (km/litro)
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
            Manutenção Mensal (R$)
          </label>
          <input
            type="number"
            step="10"
            value={maintenanceCost}
            onChange={(e) => setMaintenanceCost(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
            placeholder="5000"
          />
        </div>

        <div>
          <label className="block text-sm text-gray-700 mb-2">
            KM Rodados/Mês
          </label>
          <input
            type="number"
            step="100"
            value={kmPerMonth}
            onChange={(e) => setKmPerMonth(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
            placeholder="10000"
          />
        </div>

        <div>
          <label className="block text-sm text-gray-700 mb-2">
            Seguro Mensal (R$)
          </label>
          <input
            type="number"
            step="10"
            value={insuranceCost}
            onChange={(e) => setInsuranceCost(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
            placeholder="3000"
          />
        </div>

        <div>
          <label className="block text-sm text-gray-700 mb-2">
            Outros Custos Mensais (R$)
          </label>
          <input
            type="number"
            step="10"
            value={otherCosts}
            onChange={(e) => setOtherCosts(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
            placeholder="2000"
          />
        </div>
      </div>

      {/* Results */}
      <div className="bg-white rounded-lg p-4 border border-gray-200">
        <h4 className="text-gray-900 mb-3">Resultado</h4>
        <div className="space-y-2">
          <div className="flex justify-between items-center py-2 border-b border-gray-100">
            <span className="text-sm text-gray-600">Combustível por KM</span>
            <span className="text-gray-900">
              R$ {result.fuelCostPerKm.toFixed(2)}
            </span>
          </div>
          <div className="flex justify-between items-center py-2 border-b border-gray-100">
            <span className="text-sm text-gray-600">Manutenção por KM</span>
            <span className="text-gray-900">
              R$ {result.maintenanceCostPerKm.toFixed(2)}
            </span>
          </div>
          <div className="flex justify-between items-center py-2 border-b border-gray-100">
            <span className="text-sm text-gray-600">Seguro por KM</span>
            <span className="text-gray-900">
              R$ {result.insuranceCostPerKm.toFixed(2)}
            </span>
          </div>
          <div className="flex justify-between items-center py-2 border-b border-gray-100">
            <span className="text-sm text-gray-600">Outros custos por KM</span>
            <span className="text-gray-900">
              R$ {result.otherCostPerKm.toFixed(2)}
            </span>
          </div>
          <div className="flex justify-between items-center py-3 bg-green-50 rounded-lg px-3 mt-3">
            <span className="text-green-900">Custo Total por KM</span>
            <span className="text-green-900">
              R$ {result.totalCostPerKm.toFixed(2)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}