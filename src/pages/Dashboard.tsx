import Layout from '@/components/Layout';
import { useReports, useAuth } from '@/store/useStore';
import { Users, MapPin, FileText, Trash2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const statusVariant = (status: string) => {
  switch (status) {
    case 'Resolved': return 'default';
    case 'Pending': return 'secondary';
    case 'Delayed': return 'destructive';
    default: return 'outline';
  }
};

const Dashboard = () => {
  const { reports } = useReports();
  const { userName } = useAuth();

  const stats = [
    { label: 'Total Reports', value: reports.length, icon: FileText, bg: 'bg-stat-green' },
    { label: 'Pending', value: reports.filter((r) => r.status === 'Pending').length, icon: MapPin, bg: 'bg-stat-emerald' },
    { label: 'Resolved', value: reports.filter((r) => r.status === 'Resolved').length, icon: Trash2, bg: 'bg-stat-teal' },
    { label: 'Delayed', value: reports.filter((r) => r.status === 'Delayed').length, icon: Users, bg: 'bg-stat-lime' },
  ];

  const collectionPoints = [
    { name: 'Central Plaza', fill: 80 },
    { name: 'Westside Avenue', fill: 50 },
    { name: 'Greenwood Center', fill: 75 },
    { name: 'Hilltop Mall', fill: 30 },
  ];

  return (
    <Layout>
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-foreground">Welcome to SmartWaste Navigator</h1>
        <p className="text-muted-foreground">Here's an overview of waste management activity</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map(({ label, value, icon: Icon, bg }) => (
          <div key={label} className={`stat-card ${bg} flex items-center gap-4 text-primary-foreground`}>
            <Icon className="h-8 w-8 opacity-80" />
            <div>
              <p className="text-3xl font-extrabold">{value}</p>
              <p className="text-sm opacity-90">{label}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Recent Reports */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Waste Reports</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 px-2 font-semibold text-primary">Location</th>
                    <th className="text-left py-3 px-2 font-semibold text-primary">Type</th>
                    <th className="text-left py-3 px-2 font-semibold text-primary">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {reports.slice(0, 5).map((report) => (
                    <tr key={report.id} className="border-b border-border/50 hover:bg-muted/50 transition-colors">
                      <td className="py-3 px-2">{report.location}</td>
                      <td className="py-3 px-2">{report.wasteType}</td>
                      <td className="py-3 px-2">
                        <Badge variant={statusVariant(report.status)}>{report.status}</Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Collection Status */}
        <Card>
          <CardHeader>
            <CardTitle>Collection Status</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 px-2 font-semibold text-primary">Collection Point</th>
                    <th className="text-left py-3 px-2 font-semibold text-primary">Current Fill Level</th>
                  </tr>
                </thead>
                <tbody>
                  {collectionPoints.map((point) => (
                    <tr key={point.name} className="border-b border-border/50 hover:bg-muted/50 transition-colors">
                      <td className="py-3 px-2">{point.name}</td>
                      <td className="py-3 px-2">
                        <div className="flex items-center gap-2">
                          <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                            <div
                              className="h-full bg-primary rounded-full transition-all"
                              style={{ width: `${point.fill}%` }}
                            />
                          </div>
                          <span className="text-xs font-semibold text-primary">{point.fill}%</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>

    </Layout>
  );
};

export default Dashboard;
