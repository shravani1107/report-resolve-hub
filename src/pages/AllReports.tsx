import Layout from '@/components/Layout';
import { useReports } from '@/store/useStore';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import type { WasteReport } from '@/store/useStore';

const statusVariant = (status: string) => {
  switch (status) {
    case 'Resolved': return 'default';
    case 'Pending': return 'secondary';
    case 'Delayed': return 'destructive';
    default: return 'outline';
  }
};

const AllReports = () => {
  const { reports, updateStatus } = useReports();

  return (
    <Layout>
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-foreground">All Waste Reports</h1>
        <p className="text-muted-foreground">View and manage all reported waste issues</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Reports ({reports.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-2 font-semibold text-primary">Reporter</th>
                  <th className="text-left py-3 px-2 font-semibold text-primary">Contact</th>
                  <th className="text-left py-3 px-2 font-semibold text-primary">Location</th>
                  <th className="text-left py-3 px-2 font-semibold text-primary">Type</th>
                  <th className="text-left py-3 px-2 font-semibold text-primary">Date</th>
                  <th className="text-left py-3 px-2 font-semibold text-primary">Status</th>
                  <th className="text-left py-3 px-2 font-semibold text-primary">Action</th>
                </tr>
              </thead>
              <tbody>
                {reports.map((report) => (
                  <tr key={report.id} className="border-b border-border/50 hover:bg-muted/50 transition-colors">
                    <td className="py-3 px-2 font-medium">{report.reporterName}</td>
                    <td className="py-3 px-2">{report.contactNo}</td>
                    <td className="py-3 px-2">{report.location}</td>
                    <td className="py-3 px-2">{report.wasteType}</td>
                    <td className="py-3 px-2">{report.createdAt}</td>
                    <td className="py-3 px-2">
                      <Badge variant={statusVariant(report.status)}>{report.status}</Badge>
                    </td>
                    <td className="py-3 px-2">
                      <Select value={report.status} onValueChange={(val) => updateStatus(report.id, val as WasteReport['status'])}>
                        <SelectTrigger className="h-8 w-28 text-xs">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Pending">Pending</SelectItem>
                          <SelectItem value="Resolved">Resolved</SelectItem>
                          <SelectItem value="Delayed">Delayed</SelectItem>
                        </SelectContent>
                      </Select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </Layout>
  );
};

export default AllReports;
