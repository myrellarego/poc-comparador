import { trucks } from '../data/trucks';
import { TruckModel, CalculatorResults } from '../App';
import { ImageWithFallback } from './figma/ImageWithFallback';
import {
  Gauge,
  Zap,
  Settings,
  Fuel,
  Weight,
  Ruler,
  Scale,
  BarChart3,
  Home,
  Download,
  Calculator,
  TrendingUp,
  DollarSign,
} from 'lucide-react';
import { generateComparisonPDF } from '../utils/pdfGenerator';

interface TruckComparisonProps {
  selectedTruckIds: string[];
  calculatorResults: CalculatorResults;
}

export function TruckComparison({ selectedTruckIds, calculatorResults }: TruckComparisonProps) {
  const selectedTrucks = trucks.filter((truck) => selectedTruckIds.includes(truck.id));

  if (selectedTrucks.length < 2) {
    return null;
  }

  const specRows = [
    { key: 'engine', label: 'Motor', icon: Settings },
    { key: 'power', label: 'Potência', icon: Gauge },
    { key: 'torque', label: 'Torque', icon: Zap },
    { key: 'transmission', label: 'Transmissão', icon: Settings },
    { key: 'fuelType', label: 'Combustível', icon: Fuel },
    { key: 'capacity', label: 'Capacidade de Carga', icon: Weight },
    { key: 'wheelbase', label: 'Entre-eixos', icon: Ruler },
    { key: 'gvw', label: 'PBT', icon: Scale },
    { key: 'fuelConsumption', label: 'Consumo', icon: BarChart3 },
    { key: 'cabType', label: 'Tipo de Cabine', icon: Home },
  ];

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 sm:p-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 sm:mb-6">
        <h2 className="text-gray-900">Comparação Detalhada</h2>
        <button
          onClick={() => generateComparisonPDF(selectedTrucks, calculatorResults)}
          className="flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
        >
          <Download className="w-4 h-4" />
          Exportar PDF
        </button>
      </div>

      {/* Calculator Results Summary */}
      {(calculatorResults.costPerKm.totalCostPerKm > 0 || 
        calculatorResults.fuelCost.totalCost > 0 || 
        calculatorResults.roi.monthlyProfit !== 0) && (
        <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
          <div className="flex items-center gap-2 mb-3">
            <Calculator className="w-5 h-5 text-green-700" />
            <h3 className="text-green-900">Resultados das Calculadoras</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {calculatorResults.costPerKm.totalCostPerKm > 0 && (
              <div className="bg-white rounded-lg p-3 border border-green-100">
                <div className="flex items-center gap-2 mb-2">
                  <DollarSign className="w-4 h-4 text-green-600" />
                  <p className="text-sm text-gray-600">Custo por KM</p>
                </div>
                <p className="text-green-900">
                  R$ {calculatorResults.costPerKm.totalCostPerKm.toFixed(2)}/km
                </p>
              </div>
            )}
            {calculatorResults.fuelCost.totalCost > 0 && (
              <div className="bg-white rounded-lg p-3 border border-green-100">
                <div className="flex items-center gap-2 mb-2">
                  <Fuel className="w-4 h-4 text-green-600" />
                  <p className="text-sm text-gray-600">Gasto Combustível</p>
                </div>
                <p className="text-green-900">
                  R$ {calculatorResults.fuelCost.totalCost.toFixed(2)}
                </p>
                <p className="text-xs text-gray-500">
                  {calculatorResults.fuelCost.totalDistance.toLocaleString('pt-BR')} km
                </p>
              </div>
            )}
            {calculatorResults.roi.monthlyProfit !== 0 && (
              <div className="bg-white rounded-lg p-3 border border-green-100">
                <div className="flex items-center gap-2 mb-2">
                  <TrendingUp className="w-4 h-4 text-green-600" />
                  <p className="text-sm text-gray-600">ROI Anual</p>
                </div>
                <p className="text-green-900">
                  {calculatorResults.roi.roiPercentage.toFixed(2)}%
                </p>
                <p className="text-xs text-gray-500">
                  Retorno em {calculatorResults.roi.yearsToROI.toFixed(1)} anos
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Mobile View - Cards */}
      <div className="block sm:hidden space-y-6">
        {selectedTrucks.map((truck) => (
          <div key={truck.id} className="border border-gray-200 rounded-lg p-4">
            <div className="mb-4">
              <div className="h-40 bg-gray-100 rounded-lg overflow-hidden mb-3">
                <ImageWithFallback
                  src={truck.imageUrl}
                  alt={`${truck.brand} ${truck.model}`}
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="text-sm text-gray-600">{truck.brand}</p>
              <p className="text-gray-900">{truck.model}</p>
              <p className="text-sm text-gray-600">{truck.year}</p>
              <p className="text-blue-600 mt-2">
                {new Intl.NumberFormat('pt-BR', {
                  style: 'currency',
                  currency: 'BRL',
                  minimumFractionDigits: 0,
                }).format(truck.price)}
              </p>
            </div>
            <div className="space-y-3">
              {specRows.map((specRow) => {
                const Icon = specRow.icon;
                return (
                  <div key={specRow.key} className="flex justify-between items-start gap-2 py-2 border-b border-gray-100 last:border-0">
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <Icon className="w-4 h-4 text-gray-400" />
                      <span className="text-sm text-gray-600">{specRow.label}</span>
                    </div>
                    <span className="text-sm text-gray-900 text-right">
                      {truck.specs[specRow.key as keyof typeof truck.specs]}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Desktop View - Table */}
      <div className="hidden sm:block overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr>
              <th className="text-left p-4 border-b-2 border-gray-200 bg-gray-50 rounded-tl-lg">
                <span className="text-gray-900">Especificação</span>
              </th>
              {selectedTrucks.map((truck) => (
                <th key={truck.id} className="p-4 border-b-2 border-gray-200 bg-gray-50">
                  <div className="space-y-3">
                    <div className="h-32 bg-gray-100 rounded-lg overflow-hidden">
                      <ImageWithFallback
                        src={truck.imageUrl}
                        alt={`${truck.brand} ${truck.model}`}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">{truck.brand}</p>
                      <p className="text-gray-900">{truck.model}</p>
                      <p className="text-sm text-gray-600">{truck.year}</p>
                    </div>
                    <div className="pt-2 border-t border-gray-200">
                      <p className="text-blue-600">
                        {new Intl.NumberFormat('pt-BR', {
                          style: 'currency',
                          currency: 'BRL',
                          minimumFractionDigits: 0,
                        }).format(truck.price)}
                      </p>
                    </div>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {specRows.map((specRow, index) => {
              const Icon = specRow.icon;
              return (
                <tr
                  key={specRow.key}
                  className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}
                >
                  <td className="p-4 border-b border-gray-200">
                    <div className="flex items-center gap-2">
                      <Icon className="w-4 h-4 text-gray-400" />
                      <span className="text-gray-700">{specRow.label}</span>
                    </div>
                  </td>
                  {selectedTrucks.map((truck) => (
                    <td key={truck.id} className="p-4 border-b border-gray-200 text-center">
                      <span className="text-gray-900">
                        {truck.specs[specRow.key as keyof typeof truck.specs]}
                      </span>
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}