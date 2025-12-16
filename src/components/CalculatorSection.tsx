import { useState, useCallback } from 'react';
import { Calculator, TrendingUp, Fuel, DollarSign } from 'lucide-react';
import { CostPerKmCalculator } from './calculators/CostPerKmCalculator';
import { FuelCostCalculator } from './calculators/FuelCostCalculator';
import { ROICalculator } from './calculators/ROICalculator';
import { CalculatorResults } from '../App';

type CalculatorType = 'costPerKm' | 'fuelCost' | 'roi';

interface CalculatorSectionProps {
  onResultsChange: (results: CalculatorResults) => void;
}

export function CalculatorSection({ onResultsChange }: CalculatorSectionProps) {
  const [activeCalculator, setActiveCalculator] = useState<CalculatorType>('costPerKm');
  const [results, setResults] = useState<CalculatorResults>({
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

  const handleResultChange = useCallback((type: keyof CalculatorResults, newResult: any) => {
    setResults((prev) => {
      const updatedResults = {
        ...prev,
        [type]: newResult,
      };
      onResultsChange(updatedResults);
      return updatedResults;
    });
  }, [onResultsChange]);

  const calculators = [
    {
      id: 'costPerKm' as CalculatorType,
      name: 'Custo por KM',
      icon: Calculator,
      description: 'Calcule o custo total por quilômetro rodado',
    },
    {
      id: 'fuelCost' as CalculatorType,
      name: 'Gasto com Combustível',
      icon: Fuel,
      description: 'Estime gastos com combustível por rota',
    },
    {
      id: 'roi' as CalculatorType,
      name: 'Retorno do Investimento',
      icon: TrendingUp,
      description: 'Calcule o tempo de retorno do investimento',
    },
  ];

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 sm:p-6 mb-6">
      <div className="flex items-center gap-2 mb-6">
        <div className="bg-green-600 p-2 rounded-lg">
          <Calculator className="w-5 h-5 text-white" />
        </div>
        <div>
          <h2 className="text-gray-900">Calculadoras</h2>
          <p className="text-sm text-gray-600">Ferramentas para análise de custos</p>
        </div>
      </div>

      {/* Calculator Tabs */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
        {calculators.map((calc) => {
          const Icon = calc.icon;
          return (
            <button
              key={calc.id}
              onClick={() => setActiveCalculator(calc.id)}
              className={`p-4 rounded-lg border-2 transition-all text-left ${
                activeCalculator === calc.id
                  ? 'border-green-600 bg-green-50'
                  : 'border-gray-200 hover:border-gray-300 bg-white'
              }`}
            >
              <div className="flex items-start gap-3">
                <div
                  className={`p-2 rounded-lg ${
                    activeCalculator === calc.id ? 'bg-green-600' : 'bg-gray-100'
                  }`}
                >
                  <Icon
                    className={`w-5 h-5 ${
                      activeCalculator === calc.id ? 'text-white' : 'text-gray-600'
                    }`}
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p
                    className={`mb-1 ${
                      activeCalculator === calc.id ? 'text-green-900' : 'text-gray-900'
                    }`}
                  >
                    {calc.name}
                  </p>
                  <p className="text-xs text-gray-600">{calc.description}</p>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Calculator */}
      <div className="bg-gray-50 rounded-lg p-4 sm:p-6">
        {activeCalculator === 'costPerKm' && (
          <CostPerKmCalculator 
            onResultChange={(result) => handleResultChange('costPerKm', result)}
          />
        )}
        {activeCalculator === 'fuelCost' && (
          <FuelCostCalculator 
            onResultChange={(result) => handleResultChange('fuelCost', result)}
          />
        )}
        {activeCalculator === 'roi' && (
          <ROICalculator 
            onResultChange={(result) => handleResultChange('roi', result)}
          />
        )}
      </div>
    </div>
  );
}