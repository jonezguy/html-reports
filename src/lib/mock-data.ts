export type Kpi = {
  label: string;
  value: string;
  delta?: string;
  positive?: boolean;
  helper?: string;
};

export type ChartPoint = {
  label: string;
  value: number;
};

export type ChannelRow = {
  name: string;
  revenue: number;
  orders: number;
  conversion: number;
};

export type OrderRow = {
  id: string;
  customer: string;
  region: string;
  product: string;
  amount: number;
  status: 'Completed' | 'Pending' | 'Refunded';
  date: string;
};

export type Report = {
  title: string;
  description: string;
  owner: string;
  updated: string;
  status: 'Live' | 'Draft' | 'Planned';
  tags: string[];
  href?: string;
};

export type SalesRow = {
  id: string;
  date: string;
  customer: string;
  region: 'North America' | 'EMEA' | 'APAC' | 'LATAM';
  product: string;
  amount: number;
  status: 'Completed' | 'Pending' | 'Refunded';
};

export type FunnelStage = {
  stage: string;
  value: number;
  conversion: number;
};

export type MarketingChannel = {
  channel: string;
  spend: number;
  conversions: number;
  revenue: number;
  roas: number;
};

export type DataSource = {
  name: string;
  description: string;
  status: 'Mock' | 'Planned' | 'Connected';
  detail: string;
};

export type AdSalesMetric = {
  label: string;
  value: string;
  delta?: string;
  deltaValue?: number;
};

export type AdSalesTableRow = {
  period: string;
  totalBookings: number;
  salesPipeline: number;
  financePipeline: number;
  salesBudgetTY: number;
  salesBookedDollarBudget: number;
  salesBookedPercentBudget: number;
};

export type AdSalesPacing = {
  label: string;
  value: string;
  percent: string;
  positive?: boolean;
};

export const overviewKpis: Kpi[] = [
  {
    label: 'Monthly revenue',
    value: '$284.6K',
    delta: '+12.4%',
    helper: 'vs. previous month',
  },
  {
    label: 'Orders',
    value: '3,842',
    delta: '+8.1%',
    helper: 'vs. previous month',
  },
  {
    label: 'Conversion rate',
    value: '4.6%',
    delta: '-0.3 pts',
    positive: false,
    helper: 'vs. previous month',
  },
  {
    label: 'Avg. order value',
    value: '$74.10',
    delta: '+3.2%',
    helper: 'vs. previous month',
  },
];

export const monthlyRevenue: ChartPoint[] = [
  { label: 'Jan', value: 182000 },
  { label: 'Feb', value: 196000 },
  { label: 'Mar', value: 178000 },
  { label: 'Apr', value: 214000 },
  { label: 'May', value: 231000 },
  { label: 'Jun', value: 248000 },
  { label: 'Jul', value: 236000 },
  { label: 'Aug', value: 259000 },
  { label: 'Sep', value: 272000 },
  { label: 'Oct', value: 268000 },
  { label: 'Nov', value: 291000 },
  { label: 'Dec', value: 284600 },
];

export const channelPerformance: ChannelRow[] = [
  { name: 'Organic Search', revenue: 96400, orders: 1280, conversion: 5.2 },
  { name: 'Paid Social', revenue: 64200, orders: 910, conversion: 3.4 },
  { name: 'Email', revenue: 41800, orders: 620, conversion: 6.8 },
  { name: 'Direct', revenue: 38900, orders: 540, conversion: 4.1 },
  { name: 'Referral', revenue: 27300, orders: 360, conversion: 3.9 },
];

export const recentOrders: OrderRow[] = [
  {
    id: 'ORD-1042',
    customer: 'Northwind Traders',
    region: 'North America',
    product: 'Analytics Pro',
    amount: 1299,
    status: 'Completed',
    date: 'Dec 20, 2026',
  },
  {
    id: 'ORD-1041',
    customer: 'Acme Retail',
    region: 'EMEA',
    product: 'Dashboard Seats',
    amount: 486,
    status: 'Completed',
    date: 'Dec 20, 2026',
  },
  {
    id: 'ORD-1040',
    customer: 'Bluepeak Labs',
    region: 'APAC',
    product: 'Data Connector',
    amount: 240,
    status: 'Pending',
    date: 'Dec 19, 2026',
  },
  {
    id: 'ORD-1039',
    customer: 'Harbor & Co.',
    region: 'LATAM',
    product: 'Analytics Pro',
    amount: 1299,
    status: 'Completed',
    date: 'Dec 19, 2026',
  },
  {
    id: 'ORD-1038',
    customer: 'Summit Goods',
    region: 'North America',
    product: 'Dashboard Seats',
    amount: 318,
    status: 'Refunded',
    date: 'Dec 18, 2026',
  },
  {
    id: 'ORD-1037',
    customer: 'Cedar Health',
    region: 'EMEA',
    product: 'Data Connector',
    amount: 240,
    status: 'Completed',
    date: 'Dec 18, 2026',
  },
  {
    id: 'ORD-1036',
    customer: 'Orbit Media',
    region: 'APAC',
    product: 'Analytics Pro',
    amount: 1299,
    status: 'Pending',
    date: 'Dec 17, 2026',
  },
  {
    id: 'ORD-1035',
    customer: 'Fieldstone',
    region: 'North America',
    product: 'Dashboard Seats',
    amount: 486,
    status: 'Completed',
    date: 'Dec 17, 2026',
  },
];

export const reportCatalog: Report[] = [
  {
    title: 'Adsales Performance',
    description: 'FY27 bookings, pipeline, and pacing to budget with multi-dimensional filters.',
    owner: 'Revenue Ops',
    updated: 'Dec 23, 2026',
    status: 'Live',
    tags: ['Sales', 'Revenue'],
    href: '/dashboard/reports/sales',
  },
  {
    title: 'Marketing Funnel',
    description: 'Channel spend, conversions, and return on ad spend.',
    owner: 'Growth',
    updated: 'Dec 21, 2026',
    status: 'Live',
    tags: ['Marketing', 'Growth'],
    href: '/dashboard/reports/marketing',
  },
  {
    title: 'Customer Retention',
    description: 'Cohort retention and repeat purchase analysis.',
    owner: 'Customer Success',
    updated: 'Dec 18, 2026',
    status: 'Draft',
    tags: ['Retention'],
  },
  {
    title: 'Executive Summary',
    description: 'Board-ready KPIs across product, revenue, and marketing.',
    owner: 'Finance',
    updated: 'Dec 15, 2026',
    status: 'Planned',
    tags: ['Executive'],
  },
];

export const salesRows: SalesRow[] = [
  { id: 'S-1001', date: '2026-12-22', customer: 'Northwind Traders', region: 'North America', product: 'Analytics Pro', amount: 1299, status: 'Completed' },
  { id: 'S-1002', date: '2026-12-22', customer: 'Acme Retail', region: 'EMEA', product: 'Dashboard Seats', amount: 486, status: 'Completed' },
  { id: 'S-1003', date: '2026-12-21', customer: 'Bluepeak Labs', region: 'APAC', product: 'Data Connector', amount: 240, status: 'Pending' },
  { id: 'S-1004', date: '2026-12-21', customer: 'Harbor & Co.', region: 'LATAM', product: 'Analytics Pro', amount: 1299, status: 'Completed' },
  { id: 'S-1005', date: '2026-12-20', customer: 'Summit Goods', region: 'North America', product: 'Dashboard Seats', amount: 318, status: 'Refunded' },
  { id: 'S-1006', date: '2026-12-20', customer: 'Cedar Health', region: 'EMEA', product: 'Data Connector', amount: 240, status: 'Completed' },
  { id: 'S-1007', date: '2026-12-19', customer: 'Orbit Media', region: 'APAC', product: 'Analytics Pro', amount: 1299, status: 'Pending' },
  { id: 'S-1008', date: '2026-12-19', customer: 'Fieldstone', region: 'North America', product: 'Dashboard Seats', amount: 486, status: 'Completed' },
  { id: 'S-1009', date: '2026-12-18', customer: 'Lumen Finance', region: 'EMEA', product: 'Analytics Pro', amount: 1299, status: 'Completed' },
  { id: 'S-1010', date: '2026-12-18', customer: 'Kite & Anchor', region: 'LATAM', product: 'Data Connector', amount: 240, status: 'Refunded' },
  { id: 'S-1011', date: '2026-12-17', customer: 'Pinecrest Group', region: 'North America', product: 'Dashboard Seats', amount: 486, status: 'Pending' },
  { id: 'S-1012', date: '2026-12-17', customer: 'Solstice Energy', region: 'APAC', product: 'Analytics Pro', amount: 1299, status: 'Completed' },
  { id: 'S-1013', date: '2026-12-16', customer: 'Maple Row', region: 'EMEA', product: 'Dashboard Seats', amount: 318, status: 'Completed' },
  { id: 'S-1014', date: '2026-12-16', customer: 'Beacon Systems', region: 'North America', product: 'Data Connector', amount: 240, status: 'Pending' },
];

export const salesRegions = ['All', 'North America', 'EMEA', 'APAC', 'LATAM'] as const;
export const salesStatuses = ['All', 'Completed', 'Pending', 'Refunded'] as const;

export const marketingFunnel: FunnelStage[] = [
  { stage: 'Sessions', value: 128400, conversion: 100 },
  { stage: 'Product views', value: 76400, conversion: 59.5 },
  { stage: 'Add to cart', value: 21300, conversion: 27.9 },
  { stage: 'Checkout', value: 11200, conversion: 52.6 },
  { stage: 'Purchase', value: 8420, conversion: 75.2 },
];

export const marketingChannels: MarketingChannel[] = [
  { channel: 'Paid Search', spend: 18400, conversions: 3120, revenue: 231400, roas: 12.6 },
  { channel: 'Paid Social', spend: 12600, conversions: 2080, revenue: 148200, roas: 11.8 },
  { channel: 'Email', spend: 4200, conversions: 1640, revenue: 121800, roas: 29.0 },
  { channel: 'Organic', spend: 0, conversions: 2860, revenue: 196500, roas: 0 },
  { channel: 'Referral', spend: 2800, conversions: 720, revenue: 52300, roas: 18.7 },
];

export const dataSources: DataSource[] = [
  {
    name: 'BigQuery',
    description: 'Primary analytics warehouse for production reporting.',
    status: 'Planned',
    detail: 'Will use service-account credentials and parameterized queries.',
  },
  {
    name: 'Mock dataset',
    description: 'Static sample data used to develop layouts and interactions.',
    status: 'Mock',
    detail: 'Currently powering every report in this workspace.',
  },
  {
    name: 'Google Sheets',
    description: 'Spreadsheet-backed operational data.',
    status: 'Planned',
    detail: 'Useful for finance-owned inputs and lightweight tables.',
  },
  {
    name: 'CSV upload',
    description: 'Manual file imports for ad hoc analysis.',
    status: 'Planned',
    detail: 'Will support preview, validation, and saved datasets.',
  },
];

export const adSalesFilters = {
  gm: ['All', 'GM A', 'GM B', 'GM C'],
  ppg: ['All', 'PPG 1', 'PPG 2', 'PPG 3'],
  gcp: ['All', 'GCP X', 'GCP Y', 'GCP Z'],
  revenueType: ['All', 'Direct', 'Programmatic', 'Premium'],
  adtype: ['All', 'Display', 'Video', 'Audio'],
  industry: ['All', 'Retail', 'Finance', 'Automotive', 'Technology'],
  revenuePillar: ['All', 'Digital', 'Print', 'Events'],
  revenueGroupSubtype: ['All', 'Display', 'Video', 'Native'],
  revenueSplit: ['All', 'Brand', 'Performance'],
  tubiFlag: ['All', 'Yes', 'No'],
};

export const adSalesKpis: AdSalesMetric[] = [
  { label: 'Week 26', value: '$284.6K', delta: '+12.4%', deltaValue: 12.4 },
  { label: 'Dec', value: '$245.2K', delta: '+8.7%', deltaValue: 8.7 },
  { label: 'Q2', value: '$672.3K', delta: '+5.2%', deltaValue: 5.2 },
  { label: 'YTD', value: '$1.28M', delta: '+10.1%', deltaValue: 10.1 },
  { label: 'Full Year', value: '$2.4M', delta: '+3.8%', deltaValue: 3.8 },
  { label: 'STLY', value: '$1.16M', delta: '+10.3%', deltaValue: 10.3 },
];

export const adSalesTable: AdSalesTableRow[] = [
  {
    period: 'Jan',
    totalBookings: 184000,
    salesPipeline: 195000,
    financePipeline: 188000,
    salesBudgetTY: 175000,
    salesBookedDollarBudget: 9000,
    salesBookedPercentBudget: 5.1,
  },
  {
    period: 'Feb',
    totalBookings: 198000,
    salesPipeline: 210000,
    financePipeline: 202000,
    salesBudgetTY: 180000,
    salesBookedDollarBudget: 18000,
    salesBookedPercentBudget: 10.0,
  },
  {
    period: 'Mar',
    totalBookings: 179000,
    salesPipeline: 185000,
    financePipeline: 180000,
    salesBudgetTY: 190000,
    salesBookedDollarBudget: -11000,
    salesBookedPercentBudget: -5.8,
  },
  {
    period: 'Apr',
    totalBookings: 215000,
    salesPipeline: 225000,
    financePipeline: 218000,
    salesBudgetTY: 200000,
    salesBookedDollarBudget: 15000,
    salesBookedPercentBudget: 7.5,
  },
  {
    period: 'May',
    totalBookings: 232000,
    salesPipeline: 245000,
    financePipeline: 238000,
    salesBudgetTY: 220000,
    salesBookedDollarBudget: 12000,
    salesBookedPercentBudget: 5.5,
  },
  {
    period: 'Jun',
    totalBookings: 249000,
    salesPipeline: 260000,
    financePipeline: 252000,
    salesBudgetTY: 240000,
    salesBookedDollarBudget: 9000,
    salesBookedPercentBudget: 3.8,
  },
  {
    period: 'Jul',
    totalBookings: 237000,
    salesPipeline: 250000,
    financePipeline: 242000,
    salesBudgetTY: 230000,
    salesBookedDollarBudget: 7000,
    salesBookedPercentBudget: 3.0,
  },
  {
    period: 'Aug',
    totalBookings: 260000,
    salesPipeline: 275000,
    financePipeline: 265000,
    salesBudgetTY: 250000,
    salesBookedDollarBudget: 10000,
    salesBookedPercentBudget: 4.0,
  },
  {
    period: 'Sep',
    totalBookings: 273000,
    salesPipeline: 285000,
    financePipeline: 278000,
    salesBudgetTY: 260000,
    salesBookedDollarBudget: 13000,
    salesBookedPercentBudget: 5.0,
  },
  {
    period: 'Oct',
    totalBookings: 269000,
    salesPipeline: 280000,
    financePipeline: 272000,
    salesBudgetTY: 265000,
    salesBookedDollarBudget: 4000,
    salesBookedPercentBudget: 1.5,
  },
  {
    period: 'Nov',
    totalBookings: 292000,
    salesPipeline: 305000,
    financePipeline: 298000,
    salesBudgetTY: 280000,
    salesBookedDollarBudget: 12000,
    salesBookedPercentBudget: 4.3,
  },
  {
    period: 'Dec',
    totalBookings: 285000,
    salesPipeline: 295000,
    financePipeline: 288000,
    salesBudgetTY: 285000,
    salesBookedDollarBudget: 0,
    salesBookedPercentBudget: 0.0,
  },
];

export const adSalesPacing: AdSalesPacing[] = [
  { label: 'Last Year', value: '$1.16M', percent: '—' },
  { label: 'Booked % of LY Final', value: '—', percent: '110.3%', positive: true },
  { label: 'STLY', value: '$1.16M', percent: '—' },
  { label: 'Booked % of STLY', value: '—', percent: '110.3%', positive: true },
  { label: 'Next Year', value: '$2.6M', percent: '49.2%', positive: true },
];

