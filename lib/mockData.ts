export interface Asset {
  id: string;
  name: string;
  serialNumber: string;
  status: 'Active' | 'In Repair' | 'Retired';
  owner: string;
}

export const INITIAL_ASSETS: Asset[] = [
  {
    id: '1',
    name: 'MacBook Pro 16"',
    serialNumber: 'MBP-2023-001',
    status: 'Active',
    owner: 'Jane Doe'
  },
  {
    id: '2',
    name: 'Dell XPS 15',
    serialNumber: 'DELL-2023-X99',
    status: 'Active',
    owner: 'John Smith'
  },
  {
    id: '3',
    name: 'iPad Pro 12.9"',
    serialNumber: 'IPD-2024-A12',
    status: 'In Repair',
    owner: 'Design Team'
  },
  {
    id: '4',
    name: 'ThinkPad X1 Carbon',
    serialNumber: 'LEN-2022-T01',
    status: 'Retired',
    owner: 'IT Inventory'
  },
  {
    id: '5',
    name: 'HP LaserJet Pro',
    serialNumber: 'HP-PRT-550',
    status: 'Active',
    owner: 'Office Manager'
  },
  {
    id: '6',
    name: 'Samsung 49" Monitor',
    serialNumber: 'SAM-MON-490',
    status: 'Active',
    owner: 'Dev Station 1'
  }
];

export const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));
