import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { AuthGuard } from "@/components/auth/AuthGuard";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "sonner";
import { GraduationCap, LogOut, QrCode, BarChart3, Users, BookOpen } from "lucide-react";

const Dashboard = () => {
  const navigate = useNavigate();
  const [profile, setProfile] = useState<any>(null);
  const [userRole, setUserRole] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUserData();
  }, []);

  const fetchUserData = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        navigate("/auth");
        return;
      }

      const { data: profileData } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", user.id)
        .single();

      const { data: roleData } = await supabase
        .from("user_roles")
        .select("role")
        .eq("user_id", user.id)
        .single();

      setProfile(profileData);
      setUserRole(roleData?.role || null);
    } catch (error: any) {
      toast.error("Error loading profile");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate("/");
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <AuthGuard>
      <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-accent/5">
        <header className="bg-card border-b border-border shadow-sm">
          <div className="container mx-auto px-4 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                <GraduationCap className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-xl font-bold">CODE FATHER</h1>
                <p className="text-xs text-muted-foreground">Smart Attendance System</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="font-medium">{profile?.full_name}</p>
                <p className="text-sm text-muted-foreground capitalize">{userRole}</p>
              </div>
              <Button variant="outline" size="icon" onClick={handleLogout}>
                <LogOut className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </header>

        <main className="container mx-auto px-4 py-8">
          <div className="mb-8">
            <h2 className="text-3xl font-bold mb-2">Welcome back, {profile?.full_name?.split(' ')[0]}!</h2>
            <p className="text-muted-foreground">
              {userRole === 'teacher' && 'Manage your classes and track student attendance'}
              {userRole === 'student' && 'View your classes and mark attendance'}
              {userRole === 'admin' && 'Oversee all attendance and analytics'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {userRole === 'teacher' && (
              <>
                <Card className="hover:shadow-elegant transition-shadow cursor-pointer" onClick={() => navigate("/teacher/qr-generate")}>
                  <CardHeader>
                    <QrCode className="w-12 h-12 text-primary mb-2" />
                    <CardTitle>Generate QR Code</CardTitle>
                    <CardDescription>Create dynamic QR codes for attendance</CardDescription>
                  </CardHeader>
                </Card>
                
                <Card className="hover:shadow-elegant transition-shadow cursor-pointer" onClick={() => navigate("/teacher/classes")}>
                  <CardHeader>
                    <BookOpen className="w-12 h-12 text-accent mb-2" />
                    <CardTitle>My Classes</CardTitle>
                    <CardDescription>Manage your classes and students</CardDescription>
                  </CardHeader>
                </Card>
                
                <Card className="hover:shadow-elegant transition-shadow cursor-pointer" onClick={() => navigate("/teacher/analytics")}>
                  <CardHeader>
                    <BarChart3 className="w-12 h-12 text-chart-3 mb-2" />
                    <CardTitle>Analytics</CardTitle>
                    <CardDescription>View attendance reports and trends</CardDescription>
                  </CardHeader>
                </Card>
              </>
            )}

            {userRole === 'student' && (
              <>
                <Card className="hover:shadow-elegant transition-shadow cursor-pointer" onClick={() => navigate("/student/scan")}>
                  <CardHeader>
                    <QrCode className="w-12 h-12 text-primary mb-2" />
                    <CardTitle>Mark Attendance</CardTitle>
                    <CardDescription>Scan QR code to mark your attendance</CardDescription>
                  </CardHeader>
                </Card>
                
                <Card className="hover:shadow-elegant transition-shadow cursor-pointer" onClick={() => navigate("/student/classes")}>
                  <CardHeader>
                    <BookOpen className="w-12 h-12 text-accent mb-2" />
                    <CardTitle>My Classes</CardTitle>
                    <CardDescription>View enrolled classes</CardDescription>
                  </CardHeader>
                </Card>
                
                <Card className="hover:shadow-elegant transition-shadow cursor-pointer" onClick={() => navigate("/student/history")}>
                  <CardHeader>
                    <BarChart3 className="w-12 h-12 text-chart-3 mb-2" />
                    <CardTitle>Attendance History</CardTitle>
                    <CardDescription>Track your attendance record</CardDescription>
                  </CardHeader>
                </Card>
              </>
            )}

            {userRole === 'admin' && (
              <>
                <Card className="hover:shadow-elegant transition-shadow cursor-pointer" onClick={() => navigate("/admin/users")}>
                  <CardHeader>
                    <Users className="w-12 h-12 text-primary mb-2" />
                    <CardTitle>User Management</CardTitle>
                    <CardDescription>Manage users and roles</CardDescription>
                  </CardHeader>
                </Card>
                
                <Card className="hover:shadow-elegant transition-shadow cursor-pointer" onClick={() => navigate("/admin/analytics")}>
                  <CardHeader>
                    <BarChart3 className="w-12 h-12 text-accent mb-2" />
                    <CardTitle>System Analytics</CardTitle>
                    <CardDescription>View comprehensive reports</CardDescription>
                  </CardHeader>
                </Card>
                
                <Card className="hover:shadow-elegant transition-shadow cursor-pointer" onClick={() => navigate("/admin/classes")}>
                  <CardHeader>
                    <BookOpen className="w-12 h-12 text-chart-3 mb-2" />
                    <CardTitle>All Classes</CardTitle>
                    <CardDescription>Oversee all classes</CardDescription>
                  </CardHeader>
                </Card>
              </>
            )}
          </div>

          <Card className="mt-8">
            <CardHeader>
              <CardTitle>Quick Stats</CardTitle>
              <CardDescription>Your activity summary</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center p-4 bg-primary/5 rounded-lg">
                  <p className="text-3xl font-bold text-primary">0</p>
                  <p className="text-sm text-muted-foreground">
                    {userRole === 'teacher' ? 'Classes' : 'Enrolled Classes'}
                  </p>
                </div>
                <div className="text-center p-4 bg-accent/5 rounded-lg">
                  <p className="text-3xl font-bold text-accent">0</p>
                  <p className="text-sm text-muted-foreground">
                    {userRole === 'teacher' ? 'Students' : 'Attendance Records'}
                  </p>
                </div>
                <div className="text-center p-4 bg-chart-3/5 rounded-lg">
                  <p className="text-3xl font-bold text-chart-3">0%</p>
                  <p className="text-sm text-muted-foreground">Attendance Rate</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </main>
      </div>
    </AuthGuard>
  );
};

export default Dashboard;