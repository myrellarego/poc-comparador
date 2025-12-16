import { useState, useEffect } from 'react';
import { TrendingUp } from 'lucide-react';

interface ROICalculatorProps {
  onResultChange: (result: {
    monthlyProfit: number;
    investmentAmount: number;
    monthsToROI: number;
    yearsToROI: number;
    annualProfit: number;
    roiPercentage: number;
  }) => void;
}

export function ROICalculator({ onResultChange }: ROICalculatorProps) {
  const [truckPrice, setTruckPrice] = useState('350000');
  const [monthlyRevenue, setMonthlyRevenue] = useState('25000');
  const [monthlyExpenses, setMonthlyExpenses] = useState('15000');
  const [downPayment, setDownPayment] = useState('100000');

  useEffect(() => {
    const price = parseFloat(truckPrice) || 0;
    const revenue = parseFloat(monthlyRevenue) || 0;
    const expenses = parseFloat(monthlyExpenses) || 0;
    const down = parseFloat(downPayment) || 0;

    const monthlyProfit = revenue - expenses;
    const investmentAmount = down > 0 ? down : price;
    const monthsToROI = monthlyProfit > 0 ? investmentAmount / monthlyProfit : 0;
    const yearsToROI = monthsToROI / 12;
    const annualProfit = monthlyProfit * 12;
    const roiPercentage = investmentAmount > 0 ? (annualProfit / investmentAmount) * 100 : 0;

    onResultChange({
      monthlyProfit,
      investmentAmount,
      monthsToROI: monthsToROI > 0 ? monthsToROI : 0,
      yearsToROI: yearsToROI > 0 ? yearsToROI : 0,
      annualProfit,
      roiPercentage: roiPercentage > 0 ? roiPercentage : 0,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [truckPrice, monthlyRevenue, monthlyExpenses, downPayment]);

  const result = (() => {
    const price = parseFloat(truckPrice) || 0;
    const revenue = parseFloat(monthlyRevenue) || 0;
    const expenses = parseFloat(monthlyExpenses) || 0;
    const down = parseFloat(downPayment) || 0;

    const monthlyProfit = revenue - expenses;
    const investmentAmount = down > 0 ? down : price;
    const monthsToROI = monthlyProfit > 0 ? investmentAmount / monthlyProfit : 0;
    const yearsToROI = monthsToROI / 12;
    const annualProfit = monthlyProfit * 12;
    const roiPercentage = investmentAmount > 0 ? (annualProfit / investmentAmount) * 100 : 0;

    return {
      monthlyProfit,
      investmentAmount,
      monthsToROI: monthsToROI > 0 ? monthsToROI : 0,
      yearsToROI: yearsToROI > 0 ? yearsToROI : 0,
      annualProfit,
      roiPercentage: roiPercentage > 0 ? roiPercentage : 0,
    };
  })();

  return (
    <div>
      <h3 className="text-gray-900 mb-4 flex items-center gap-2">
        <TrendingUp className="w-5 h-5 text-green-600" />
        Calculadora de Retorno do Investimento (ROI)
      </h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
        <div>
          <label className="block text-sm text-gray-700 mb-2">
            Preço do Caminhão (R$)
          </label>
          <input
            type="number"
            step="1000"
            value={truckPrice}
            onChange={(e) => setTruckPrice(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
            placeholder="450000"
          />
        </div>

        <div>
          <label className="block text-sm text-gray-700 mb-2">
            Entrada/Investimento Inicial (R$)
          </label>
          <input
            type="number"
            step="1000"
            value={downPayment}
            onChange={(e) => setDownPayment(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
            placeholder="100000"
          />
          <p className="text-xs text-gray-500 mt-1">
            Deixe 0 para usar o preço total
          </p>
        </div>

        <div>
          <label className="block text-sm text-gray-700 mb-2">
            Receita Mensal (R$)
          </label>
          <input
            type="number"
            step="100"
            value={monthlyRevenue}
            onChange={(e) => setMonthlyRevenue(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
            placeholder="25000"
          />
        </div>

        <div>
          <label className="block text-sm text-gray-700 mb-2">
            Despesas Mensais (R$)
          </label>
          <input
            type="number"
            step="100"
            value={monthlyExpenses}
            onChange={(e) => setMonthlyExpenses(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
            placeholder="12000"
          />
          <p className="text-xs text-gray-500 mt-1">
            Inclui combustível, manutenção, seguro, etc.
          </p>
        </div>
      </div>

      {/* Results */}
      <div className="bg-white rounded-lg p-4 border border-gray-200">
        <h4 className="text-gray-900 mb-3">Resultado</h4>
        <div className="space-y-2">
          <div className="flex justify-between items-center py-2 border-b border-gray-100">
            <span className="text-sm text-gray-600">Lucro Mensal</span>
            <span className={`${result.monthlyProfit > 0 ? 'text-green-600' : 'text-red-600'}`}>
              R$ {result.monthlyProfit.toFixed(2)}
            </span>
          </div>
          <div className="flex justify-between items-center py-2 border-b border-gray-100">
            <span className="text-sm text-gray-600">Lucro Anual</span>
            <span className={`${result.annualProfit > 0 ? 'text-green-600' : 'text-red-600'}`}>
              R$ {result.annualProfit.toFixed(2)}
            </span>
          </div>
          <div className="flex justify-between items-center py-2 border-b border-gray-100">
            <span className="text-sm text-gray-600">Investimento Total</span>
            <span className="text-gray-900">
              R$ {result.investmentAmount.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
            </span>
          </div>
          <div className="flex justify-between items-center py-2 border-b border-gray-100">
            <span className="text-sm text-gray-600">Tempo para Retorno</span>
            <span className="text-gray-900">
              {result.monthsToROI > 0 ? (
                <>
                  {result.monthsToROI.toFixed(1)} meses ({result.yearsToROI.toFixed(1)} anos)
                </>
              ) : (
                'N/A'
              )}
            </span>
          </div>
          <div className="flex justify-between items-center py-3 bg-green-50 rounded-lg px-3 mt-3">
            <span className="text-green-900">ROI Anual</span>
            <span className="text-green-900">
              {result.roiPercentage.toFixed(2)}%
            </span>
          </div>
        </div>

        {result.monthlyProfit <= 0 && (
          <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-sm text-red-800">
              ⚠️ Atenção: As despesas estão maiores ou iguais à receita. Revise seus valores.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}