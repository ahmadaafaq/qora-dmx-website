
export interface ROIInputs {
  monthlyAdSpend: number;
  currentCPL: number;
  conversionRate: number;
  teamSize: number;
  industry: string;
}

export interface ROIResults {
  costSavings: number;
  workloadReduction: number;
  revenueIncrease: number;
  staffOptimization: number;
  roiImprovement: number;
}

export enum VerticalType {
  Hospitals = 'Hospitals',
  Education = 'Education',
  RealEstate = 'Real Estate',
  Ecommerce = 'E-commerce',
  Enterprises = 'Enterprises'
}
