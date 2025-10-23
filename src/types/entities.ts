export interface Client {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  status: 'active' | 'inactive' | 'pending';
  monthlyRevenue: number;
  startDate: string;
  services: string[];
}

export interface Revenue {
  id: string;
  source: string;
  amount: number;
  date: string;
  category: 'service' | 'consulting' | 'subscription' | 'other';
  clientId?: string;
  status: 'paid' | 'pending' | 'overdue';
}

export interface Expense {
  id: string;
  description: string;
  amount: number;
  date: string;
  category: 'salary' | 'rent' | 'utilities' | 'software' | 'marketing' | 'other';
  status: 'paid' | 'pending';
  vendor: string;
}

export interface Asset {
  id: string;
  name: string;
  type: 'equipment' | 'software' | 'property' | 'vehicle' | 'other';
  purchaseDate: string;
  purchasePrice: number;
  currentValue: number;
  depreciationRate: number;
  owner: 'company' | string;
}

export interface StrategicPlan {
  id: string;
  title: string;
  description: string;
  year: number;
  goals: Goal[];
  status: 'draft' | 'active' | 'completed';
}

export interface Goal {
  id: string;
  title: string;
  target: number;
  current: number;
  unit: string;
  deadline: string;
}

export interface MonthlyPlan {
  id: string;
  month: string;
  year: number;
  revenueTarget: number;
  expenseTarget: number;
  tasks: Task[];
}

export interface Task {
  id: string;
  title: string;
  completed: boolean;
  priority: 'low' | 'medium' | 'high';
}

export interface TaxPlan {
  id: string;
  taxType: string;
  dueDate: string;
  estimatedAmount: number;
  status: 'upcoming' | 'filed' | 'paid' | 'overdue';
  notes: string;
}

export interface FinancialConsulting {
  id: string;
  clientId: string;
  serviceType: string;
  startDate: string;
  endDate: string;
  status: 'active' | 'completed' | 'cancelled';
  revenue: number;
  hours: number;
}

export interface CompanyOpening {
  id: string;
  companyName: string;
  clientName: string;
  industry: string;
  status: 'consultation' | 'documentation' | 'registration' | 'completed';
  startDate: string;
  targetDate: string;
  documents: Document[];
}

export interface Document {
  id: string;
  name: string;
  status: 'pending' | 'submitted' | 'approved';
}
