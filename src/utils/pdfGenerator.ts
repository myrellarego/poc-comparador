import jsPDF from 'jspdf';
import { TruckModel, CalculatorResults } from '../App';

export function generateComparisonPDF(trucks: TruckModel[], calculatorResults: CalculatorResults) {
  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 15;
  let yPosition = margin;

  // Helper function to check if we need a new page
  const checkNewPage = (heightNeeded: number) => {
    if (yPosition + heightNeeded > pageHeight - margin) {
      doc.addPage();
      yPosition = margin;
      return true;
    }
    return false;
  };

  // Title
  doc.setFontSize(20);
  doc.setTextColor(30, 64, 175); // Blue color
  doc.text('Comparação de Caminhões', pageWidth / 2, yPosition, { align: 'center' });
  yPosition += 12;

  // Date
  doc.setFontSize(10);
  doc.setTextColor(100, 100, 100);
  const currentDate = new Date().toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });
  doc.text(`Gerado em: ${currentDate}`, pageWidth / 2, yPosition, { align: 'center' });
  yPosition += 15;

  // Calculator Results Section
  const hasCalculatorResults = 
    calculatorResults.costPerKm.totalCostPerKm > 0 || 
    calculatorResults.fuelCost.totalCost > 0 || 
    calculatorResults.roi.monthlyProfit !== 0;

  if (hasCalculatorResults) {
    checkNewPage(40);
    
    // Section title
    doc.setFontSize(14);
    doc.setTextColor(22, 163, 74); // Green color
    doc.text('Resultados das Calculadoras', margin, yPosition);
    yPosition += 8;

    doc.setFontSize(10);
    doc.setTextColor(75, 85, 99);

    // Cost per KM
    if (calculatorResults.costPerKm.totalCostPerKm > 0) {
      doc.setFont(undefined, 'bold');
      doc.text('Custo por KM:', margin + 3, yPosition);
      doc.setFont(undefined, 'normal');
      doc.text(
        `R$ ${calculatorResults.costPerKm.totalCostPerKm.toFixed(2)}/km`,
        margin + 40,
        yPosition
      );
      yPosition += 5;
      doc.setFontSize(9);
      doc.setTextColor(100, 100, 100);
      doc.text(
        `(Combustível: R$ ${calculatorResults.costPerKm.fuelCostPerKm.toFixed(2)} | ` +
        `Manutenção: R$ ${calculatorResults.costPerKm.maintenanceCostPerKm.toFixed(2)} | ` +
        `Seguro: R$ ${calculatorResults.costPerKm.insuranceCostPerKm.toFixed(2)})`,
        margin + 3,
        yPosition
      );
      yPosition += 8;
      doc.setFontSize(10);
      doc.setTextColor(75, 85, 99);
    }

    // Fuel Cost
    if (calculatorResults.fuelCost.totalCost > 0) {
      doc.setFont(undefined, 'bold');
      doc.text('Gasto com Combustível:', margin + 3, yPosition);
      doc.setFont(undefined, 'normal');
      doc.text(
        `R$ ${calculatorResults.fuelCost.totalCost.toFixed(2)}`,
        margin + 55,
        yPosition
      );
      yPosition += 5;
      doc.setFontSize(9);
      doc.setTextColor(100, 100, 100);
      doc.text(
        `(${calculatorResults.fuelCost.totalDistance.toLocaleString('pt-BR')} km | ` +
        `${calculatorResults.fuelCost.totalLiters.toFixed(2)} litros | ` +
        `R$ ${calculatorResults.fuelCost.costPerTrip.toFixed(2)} por viagem)`,
        margin + 3,
        yPosition
      );
      yPosition += 8;
      doc.setFontSize(10);
      doc.setTextColor(75, 85, 99);
    }

    // ROI
    if (calculatorResults.roi.monthlyProfit !== 0) {
      doc.setFont(undefined, 'bold');
      doc.text('Retorno do Investimento:', margin + 3, yPosition);
      doc.setFont(undefined, 'normal');
      doc.text(
        `${calculatorResults.roi.roiPercentage.toFixed(2)}% ao ano`,
        margin + 55,
        yPosition
      );
      yPosition += 5;
      doc.setFontSize(9);
      doc.setTextColor(100, 100, 100);
      doc.text(
        `(Lucro mensal: R$ ${calculatorResults.roi.monthlyProfit.toFixed(2)} | ` +
        `Retorno em: ${calculatorResults.roi.yearsToROI.toFixed(1)} anos | ` +
        `Investimento: R$ ${calculatorResults.roi.investmentAmount.toLocaleString('pt-BR', { minimumFractionDigits: 2 })})`,
        margin + 3,
        yPosition
      );
      yPosition += 8;
      doc.setFontSize(10);
      doc.setTextColor(75, 85, 99);
    }

    // Separator line
    doc.setDrawColor(229, 231, 235);
    doc.setLineWidth(0.5);
    doc.line(margin, yPosition, pageWidth - margin, yPosition);
    yPosition += 10;
  }

  // Specs to display
  const specRows = [
    { key: 'engine', label: 'Motor' },
    { key: 'power', label: 'Potência' },
    { key: 'torque', label: 'Torque' },
    { key: 'transmission', label: 'Transmissão' },
    { key: 'fuelType', label: 'Combustível' },
    { key: 'capacity', label: 'Capacidade de Carga' },
    { key: 'wheelbase', label: 'Entre-eixos' },
    { key: 'gvw', label: 'PBT' },
    { key: 'fuelConsumption', label: 'Consumo' },
    { key: 'cabType', label: 'Tipo de Cabine' },
  ];

  // For each truck, create a section
  trucks.forEach((truck, index) => {
    checkNewPage(60);

    // Truck header background
    doc.setFillColor(239, 246, 255); // Light blue background
    doc.rect(margin, yPosition, pageWidth - 2 * margin, 25, 'F');

    // Truck brand and model
    doc.setFontSize(16);
    doc.setTextColor(30, 64, 175);
    doc.text(`${truck.brand} ${truck.model}`, margin + 5, yPosition + 8);

    // Year
    doc.setFontSize(10);
    doc.setTextColor(100, 100, 100);
    doc.text(`Ano: ${truck.year}`, margin + 5, yPosition + 15);

    // Price
    doc.setFontSize(14);
    doc.setTextColor(37, 99, 235);
    const price = new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
      minimumFractionDigits: 0,
    }).format(truck.price);
    doc.text(price, pageWidth - margin - 5, yPosition + 12, { align: 'right' });

    // Category
    doc.setFontSize(9);
    doc.setTextColor(75, 85, 99);
    doc.text(
      `Categoria: ${truck.category.charAt(0).toUpperCase() + truck.category.slice(1)}`,
      margin + 5,
      yPosition + 21
    );

    yPosition += 30;

    // Specifications table
    doc.setFontSize(10);
    const colWidth = (pageWidth - 2 * margin) / 2;
    let specYPosition = yPosition;

    specRows.forEach((spec, specIndex) => {
      if (specIndex > 0 && specIndex % 10 === 0) {
        checkNewPage(10);
        specYPosition = yPosition;
      }

      // Alternating row colors
      if (specIndex % 2 === 0) {
        doc.setFillColor(249, 250, 251);
        doc.rect(margin, specYPosition - 4, pageWidth - 2 * margin, 8, 'F');
      }

      // Spec label
      doc.setTextColor(75, 85, 99);
      doc.setFont(undefined, 'bold');
      doc.text(spec.label + ':', margin + 3, specYPosition);

      // Spec value
      doc.setTextColor(31, 41, 55);
      doc.setFont(undefined, 'normal');
      const value = truck.specs[spec.key as keyof typeof truck.specs];
      doc.text(value, margin + colWidth, specYPosition);

      specYPosition += 8;
    });

    yPosition = specYPosition + 10;

    // Add separator line between trucks
    if (index < trucks.length - 1) {
      checkNewPage(15);
      doc.setDrawColor(229, 231, 235);
      doc.setLineWidth(0.5);
      doc.line(margin, yPosition, pageWidth - margin, yPosition);
      yPosition += 15;
    }
  });

  // Footer on last page
  doc.setFontSize(8);
  doc.setTextColor(150, 150, 150);
  doc.text(
    'Comparador de Caminhões - Figma Make',
    pageWidth / 2,
    pageHeight - 10,
    { align: 'center' }
  );

  // Save the PDF
  const fileName = `comparacao-caminhoes-${new Date().getTime()}.pdf`;
  doc.save(fileName);
}