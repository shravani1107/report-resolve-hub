import { create } from 'zustand';

export interface WasteReport {
  id: string;
  location: string;
  wasteType: string;
  description: string;
  contactNo: string;
  reporterName: string;
  status: 'Pending' | 'Resolved' | 'Delayed';
  createdAt: string;
}

interface AuthState {
  isLoggedIn: boolean;
  userName: string;
  login: (email: string, password: string) => boolean;
  logout: () => void;
}

interface ReportsState {
  reports: WasteReport[];
  addReport: (report: Omit<WasteReport, 'id' | 'status' | 'createdAt'>) => void;
  updateStatus: (id: string, status: WasteReport['status']) => void;
}

export const useAuth = create<AuthState>((set) => ({
  isLoggedIn: false,
  userName: '',
  login: (email: string, _password: string) => {
    const name = email.split('@')[0];
    set({ isLoggedIn: true, userName: name.charAt(0).toUpperCase() + name.slice(1) });
    return true;
  },
  logout: () => set({ isLoggedIn: false, userName: '' }),
}));

const initialReports: WasteReport[] = [
  { id: '1', location: 'Park Street', wasteType: 'Plastic Waste', description: 'Plastic bags dumped near park entrance', contactNo: '9876543210', reporterName: 'Rahul', status: 'Pending', createdAt: '2026-02-10' },
  { id: '2', location: 'Downtown', wasteType: 'Organic Waste', description: 'Food waste near restaurant area', contactNo: '9876543211', reporterName: 'Priya', status: 'Resolved', createdAt: '2026-02-08' },
  { id: '3', location: 'Park Street', wasteType: 'Organic Waste', description: 'Garden waste piled up', contactNo: '9876543212', reporterName: 'Amit', status: 'Pending', createdAt: '2026-02-11' },
  { id: '4', location: 'Evenstown', wasteType: 'Organic Waste', description: 'Decomposing waste near road', contactNo: '9876543213', reporterName: 'Sneha', status: 'Delayed', createdAt: '2026-02-05' },
  { id: '5', location: 'Greenwood Avenue', wasteType: 'Electronic Waste', description: 'Old broken TV dumped at the corner', contactNo: '9876543214', reporterName: 'John', status: 'Pending', createdAt: '2026-02-12' },
];

export const useReports = create<ReportsState>((set) => ({
  reports: initialReports,
  addReport: (report) =>
    set((state) => ({
      reports: [
        {
          ...report,
          id: String(Date.now()),
          status: 'Pending',
          createdAt: new Date().toISOString().split('T')[0],
        },
        ...state.reports,
      ],
    })),
  updateStatus: (id, status) =>
    set((state) => ({
      reports: state.reports.map((r) => (r.id === id ? { ...r, status } : r)),
    })),
}));
