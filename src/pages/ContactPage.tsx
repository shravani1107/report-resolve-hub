import Layout from '@/components/Layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Phone } from 'lucide-react';

const contacts = [
  { dept: 'Central Waste Management', phone: '1800-123-4567', area: 'All Areas' },
  { dept: 'Hazardous Waste Unit', phone: '1800-123-4568', area: 'Chemical & E-waste' },
  { dept: 'Street Cleaning Division', phone: '1800-123-4569', area: 'Roads & Public Spaces' },
  { dept: 'Green Waste Collection', phone: '1800-123-4570', area: 'Parks & Gardens' },
  { dept: 'Emergency Cleanup', phone: '112', area: '24/7 Emergency' },
];

const ContactPage = () => {
  return (
    <Layout>
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-foreground">Cleaning Department Contacts</h1>
        <p className="text-muted-foreground">Reach out to the right department for assistance</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Phone className="h-5 w-5 text-primary" /> Department Directory
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {contacts.map((contact) => (
              <div key={contact.phone} className="flex items-center gap-4 p-4 rounded-lg bg-muted/50 hover:bg-muted transition-colors">
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Phone className="h-5 w-5 text-primary" />
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-foreground">{contact.dept}</p>
                  <p className="text-sm text-muted-foreground">{contact.area}</p>
                </div>
                <a href={`tel:${contact.phone}`} className="text-lg font-bold text-primary hover:underline">
                  {contact.phone}
                </a>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </Layout>
  );
};

export default ContactPage;
