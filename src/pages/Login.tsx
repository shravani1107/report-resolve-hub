import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/store/useStore';
import { Recycle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import recycleImg from '@/assets/recycle-illustration.png';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Please fill in all fields');
      return;
    }
    login(email, password);
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <Card className="w-full max-w-4xl overflow-hidden shadow-xl">
        <div className="grid md:grid-cols-2">
          {/* Left side - illustration */}
          <div className="bg-secondary flex flex-col items-center justify-center p-8">
            <div className="flex items-center gap-2 mb-6">
              <Recycle className="h-8 w-8 text-primary" />
              <h1 className="text-2xl font-bold text-foreground">Smart Waste Management System</h1>
            </div>
            <img src={recycleImg} alt="Recycling illustration" className="w-64 h-64 object-contain" />
          </div>

          {/* Right side - form */}
          <div className="p-8">
            <CardHeader className="px-0 pt-0">
              <CardTitle className="text-2xl text-foreground">Welcome Back</CardTitle>
              <p className="text-muted-foreground text-sm">Sign in to manage waste reports</p>
            </CardHeader>
            <CardContent className="px-0 pb-0">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <Input
                    id="password"
                    type="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
                {error && <p className="text-destructive text-sm">{error}</p>}
                <Button type="submit" className="w-full" size="lg">
                  Login
                </Button>
                <p className="text-center text-sm text-muted-foreground">
                  Don't have an account?{' '}
                  <span className="text-primary font-medium cursor-pointer hover:underline">Register</span>
                </p>
              </form>
            </CardContent>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default Login;
