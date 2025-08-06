import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAuth } from "@/components/AuthContext";
import {
  Users,
  Calendar,
  DollarSign,
  TrendingUp,
  Clock,
  CheckCircle,
  XCircle,
  Settings,
  BarChart3,
  UserPlus,
  CalendarPlus,
} from "lucide-react";

interface DashboardStats {
  totalBookings: number;
  activeUsers: number;
  revenue: number;
  pendingBookings: number;
}

interface RecentBooking {
  id: string;
  customerName: string;
  service: string;
  date: string;
  time: string;
  status: "confirmed" | "pending" | "cancelled";
  amount: number;
}

export const AdminDashboard = () => {
  const { user } = useAuth();

  // Mock data - replace with actual API calls
  const [stats] = useState<DashboardStats>({
    totalBookings: 156,
    activeUsers: 89,
    revenue: 12750,
    pendingBookings: 8,
  });

  const [recentBookings] = useState<RecentBooking[]>([
    {
      id: "1",
      customerName: "Alice Johnson",
      service: "Dental Cleaning",
      date: "2024-02-15",
      time: "10:00 AM",
      status: "confirmed",
      amount: 120,
    },
    {
      id: "2",
      customerName: "Bob Smith",
      service: "Hair Cut",
      date: "2024-02-16",
      time: "2:30 PM",
      status: "pending",
      amount: 45,
    },
    {
      id: "3",
      customerName: "Carol Davis",
      service: "Consultation",
      date: "2024-02-14",
      time: "9:00 AM",
      status: "confirmed",
      amount: 200,
    },
    {
      id: "4",
      customerName: "David Wilson",
      service: "Therapy Session",
      date: "2024-02-17",
      time: "11:00 AM",
      status: "cancelled",
      amount: 150,
    },
  ]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "confirmed":
        return "success";
      case "pending":
        return "secondary";
      case "cancelled":
        return "destructive";
      default:
        return "secondary";
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    });
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount);
  };
  const [NewUserName, setNewUserName] = useState("");
  const [users, setUsers] = useState([]);
  const [showNewUserPopup, setShowNewUserPopup] = useState(false);
  const [editUserIndex, setEditUserIndex] = useState<number | null>(null);
  const [editUserName, setEditUserName] = useState("");
  const [showEditUserPopup, setShowEditUserPopup] = useState(false);
  const [showCreateService, setShowCreateService] = useState(false);
  const [newService, setNewService] = useState({
    id: 0,
    name: "",
    description: "",
    price: 0,
  });
  const [service, setService] = useState(() => {
    return JSON.parse(localStorage.getItem("services") || "[]");
  });


  useEffect(() => {
    localStorage.setItem("services", JSON.stringify(service));
  }, [service]);

  return (
    <div className="min-h-screen bg-background">
      {/* Create Service Popup */}
      {showCreateService && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
          <Card className="w-full max-w-md">
            <CardHeader>
              <h2 className="text-lg font-bold">Create New Service</h2>
            </CardHeader>
            <CardContent>
              <form className="space-y-4">
                <input
                  type="text"
                  placeholder="Service Name"
                  className="w-full p-2 border rounded"
                  value={newService.name}
                  onChange={(e) =>
                    setNewService({ ...newService, name: e.target.value })
                  }
                />
                <textarea
                  placeholder="Description"
                  className="w-full p-2 border rounded"
                  value={newService.description}
                  onChange={(e) =>
                    setNewService({
                      ...newService,
                      description: e.target.value,
                    })
                  }
                ></textarea>
                <input
                  type="number"
                  placeholder="Price"
                  className="w-full p-2 border rounded"
                  value={newService.price}
                  onChange={(e) =>
                    setNewService({
                      ...newService,
                      price: Number(e.target.value),
                    })
                  }
                />
              </form>
            </CardContent>
            <CardFooter className="flex justify-end space-x-2">
              <Button
                onClick={() => {
                  setService([...service, newService]);
                  setShowCreateService(false);
                }}
              >
                Create
              </Button>
              <Button
                onClick={() => setShowCreateService(false)}
                variant="outline"
              >
                Cancel
              </Button>
            </CardFooter>
          </Card>
        </div>
      )}

      {/* Edit User Popup */}
      {showEditUserPopup && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
          <Card className="w-full max-w-md">
            <CardHeader>
              <h2 className="text-lg font-bold">Edit User</h2>
            </CardHeader>
            <CardContent>
              <form
                className="space-y-4"
                onSubmit={(e) => {
                  e.preventDefault();
                  if (editUserIndex !== null) {
                    const updated = [...users];
                    updated[editUserIndex] = {
                      ...updated[editUserIndex],
                      name: editUserName,
                    };
                    setUsers(updated);
                  }
                  setShowEditUserPopup(false);
                }}
              >
                <input
                  type="text"
                  placeholder="Name"
                  className="w-full p-2 border rounded"
                  value={editUserName}
                  onChange={(e) => setEditUserName(e.target.value)}
                />
                <Button type="submit">Save</Button>
                <Button
                  variant="outline"
                  onClick={() => setShowEditUserPopup(false)}
                  className="ml-5"
                >
                  Cancel
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      )}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">
            Admin Dashboard
          </h1>
          <p className="text-muted-foreground">
            Welcome back, {user?.name}. Here's what's happening with your
            business today.
          </p>
        </div>
        {/* New User Popup */}
        {showNewUserPopup && (
          <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
            <Card className="w-full max-w-md">
              <CardHeader>
                <h2 className="text-lg font-bold">add New User</h2>
              </CardHeader>
              <CardContent>
                <form className="space-y-4">
                  <input
                    type="text"
                    placeholder="Name"
                    className="w-full p-2 border rounded"
                    value={NewUserName}
                    onChange={(e) => setNewUserName(e.target.value)}
                  />
                  <Button
                    onClick={() => {
                      setUsers([...users, { name: NewUserName }]);
                      setNewUserName("");
                      setShowNewUserPopup(false);
                    }}
                  >
                    Add User
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => setShowNewUserPopup(false)}
                    className="ml-5"
                  >
                    Cancel
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card className="bg-gradient-card shadow-card border-0 hover:shadow-elegant transition-all duration-300">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Bookings</p>
                <p className="text-2xl font-bold text-foreground">
                  {stats.totalBookings}
                </p>
                <p className="text-xs text-success flex items-center mt-1">
                  <TrendingUp className="h-3 w-3 mr-1" />
                  +12% from last month
                </p>
              </div>
              <Calendar className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-card shadow-card border-0 hover:shadow-elegant transition-all duration-300">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Active Users</p>
                <p className="text-2xl font-bold text-foreground">
                  {stats.activeUsers}
                </p>
                <p className="text-xs text-success flex items-center mt-1">
                  <TrendingUp className="h-3 w-3 mr-1" />
                  +8% from last month
                </p>
              </div>
              <Users className="h-8 w-8 text-accent" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-card shadow-card border-0 hover:shadow-elegant transition-all duration-300">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Revenue</p>
                <p className="text-2xl font-bold text-foreground">
                  {formatCurrency(stats.revenue)}
                </p>
                <p className="text-xs text-success flex items-center mt-1">
                  <TrendingUp className="h-3 w-3 mr-1" />
                  +15% from last month
                </p>
              </div>
              <DollarSign className="h-8 w-8 text-success" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-card shadow-card border-0 hover:shadow-elegant transition-all duration-300">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Pending</p>
                <p className="text-2xl font-bold text-foreground">
                  {stats.pendingBookings}
                </p>
                <p className="text-xs text-muted-foreground flex items-center mt-1">
                  <Clock className="h-3 w-3 mr-1" />
                  Need attention
                </p>
              </div>
              <Clock className="h-8 w-8 text-accent" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Tabs */}
      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="grid w-full lg:w-[600px] grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="bookings">Bookings</TabsTrigger>
          <TabsTrigger value="users">Users</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Quick Actions */}
            <div className="lg:col-span-1">
              <Card className="shadow-elegant">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Settings className="h-5 w-5" />
                    Quick Actions
                  </CardTitle>
                  <CardDescription>Common administrative tasks</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button
                    variant="hero"
                    className="w-full justify-start"
                    onClick={() => setShowNewUserPopup(true)}
                  >
                    <UserPlus className="mr-2 h-4 w-4" />
                    Add New User
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full justify-start"
                    onClick={() => setShowCreateService(true)}
                  >
                    <CalendarPlus className="mr-2 h-4 w-4" />
                    Create Service
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <Settings className="mr-2 h-4 w-4" />
                    System Settings
                  </Button>
                </CardContent>
              </Card>
            </div>
            {/* Recent Bookings */}
            <div className="lg:col-span-2">
              <Card className="shadow-elegant">
                <CardHeader>
                  <CardTitle>Recent Bookings</CardTitle>
                  <CardDescription>
                    Latest booking activity across all services
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recentBookings.map((booking) => (
                      <div
                        key={booking.id}
                        className="p-4 border border-border rounded-lg hover:shadow-card transition-all duration-200 bg-gradient-card"
                      >
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                              <span className="text-sm font-medium text-primary">
                                {booking.customerName
                                  .split(" ")
                                  .map((n) => n[0])
                                  .join("")}
                              </span>
                            </div>
                            <div>
                              <p className="font-medium text-foreground">
                                {booking.customerName}
                              </p>
                              <p className="text-sm text-muted-foreground">
                                {booking.service}
                              </p>
                            </div>
                          </div>
                          <div className="text-right">
                            <Badge
                              variant={getStatusColor(booking.status) as any}
                            >
                              {booking.status}
                            </Badge>
                            <p className="text-sm font-medium mt-1">
                              {formatCurrency(booking.amount)}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center justify-between text-sm text-muted-foreground">
                          <span>
                            {formatDate(booking.date)} at {booking.time}
                          </span>
                          <div className="flex gap-2">
                            {booking.status === "pending" && (
                              <>
                                <Button size="sm" variant="outline">
                                  <CheckCircle className="h-3 w-3 mr-1" />
                                  Approve
                                </Button>
                                <Button size="sm" variant="outline">
                                  <XCircle className="h-3 w-3 mr-1" />
                                  Decline
                                </Button>
                              </>
                            )}
                            <Button size="sm" variant="ghost">
                              View Details
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="bookings">
          <Card className="shadow-elegant">
            <CardHeader>
              <CardTitle>All Bookings</CardTitle>
              <CardDescription>
                Comprehensive view of all booking activities
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8">
                {recentBookings ? (
                  recentBookings.map((booking) => (
                    <div
                      key={booking.id}
                      className="p-4 border border-border rounded-lg hover:shadow-card transition-all duration-200 bg-gradient-card"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                            <span className="text-sm font-medium text-primary">
                              {booking.customerName
                                .split(" ")
                                .map((n) => n[0])
                                .join("")}
                            </span>
                          </div>
                          <div>
                            <p className="font-medium text-foreground">
                              {booking.customerName}
                            </p>
                            <p className="text-sm text-muted-foreground">
                              {booking.service}
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <Badge
                            variant={getStatusColor(booking.status) as any}
                          >
                            {booking.status}
                          </Badge>
                          <p className="text-sm font-medium mt-1">
                            {formatCurrency(booking.amount)}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between text-sm text-muted-foreground">
                        <span>
                          {formatDate(booking.date)} at {booking.time}
                        </span>
                        <div className="flex gap-2">
                          {booking.status === "pending" && (
                            <>
                              <Button size="sm" variant="outline">
                                <CheckCircle className="h-3 w-3 mr-1" />
                                Approve
                              </Button>
                              <Button size="sm" variant="outline">
                                <XCircle className="h-3 w-3 mr-1" />
                                Decline
                              </Button>
                            </>
                          )}
                          <Button size="sm" variant="ghost">
                            View Details
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <>
                    <Calendar className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">
                      Bookings management interface will be implemented here
                    </p>
                    <Button variant="hero" className="mt-4">
                      Manage Bookings
                    </Button>
                  </>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="users">
          <Card className="shadow-elegant">
            <CardHeader>
              <CardTitle>User Management</CardTitle>
              <CardDescription>
                Manage system users and their permissions
              </CardDescription>
            </CardHeader>
            <CardContent>
              {users ? (
                users.map((user, index) => (
                  <div
                    key={index}
                    className="p-4 border border-border rounded-lg hover:shadow-card transition-all duration-200 bg-gradient-card mb-4"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-medium">{user.name}</span>
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => {
                            setEditUserIndex(index);
                            setEditUserName(user.name);
                            setShowEditUserPopup(true);
                          }}
                        >
                          Edit
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => {
                            setUsers(users.filter((_, i) => i !== index));
                          }}
                        >
                          Delete
                        </Button>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-8">
                  <Users className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">
                    User management interface will be implemented here
                  </p>
                  <Button variant="hero" className="mt-4">
                    Manage Users
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics">
          <Card className="shadow-elegant">
            <CardHeader>
              <CardTitle>Analytics & Reports</CardTitle>
              <CardDescription>
                Business insights and performance metrics
              </CardDescription>
            </CardHeader>
            <CardContent>
              {stats ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                  <Card className="bg-gradient-card shadow-card border-0 hover:shadow-elegant transition-all duration-300">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm text-muted-foreground">
                            Total Bookings
                          </p>
                          <p className="text-2xl font-bold text-foreground">
                            {stats.totalBookings}
                          </p>
                          <p className="text-xs text-success flex items-center mt-1">
                            <TrendingUp className="h-3 w-3 mr-1" />
                            +12% from last month
                          </p>
                        </div>
                        <Calendar className="h-8 w-8 text-primary" />
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-gradient-card shadow-card border-0 hover:shadow-elegant transition-all duration-300">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm text-muted-foreground">
                            Active Users
                          </p>
                          <p className="text-2xl font-bold text-foreground">
                            {stats.activeUsers}
                          </p>
                          <p className="text-xs text-success flex items-center mt-1">
                            <TrendingUp className="h-3 w-3 mr-1" />
                            +8% from last month
                          </p>
                        </div>
                        <Users className="h-8 w-8 text-accent" />
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-gradient-card shadow-card border-0 hover:shadow-elegant transition-all duration-300">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm text-muted-foreground">
                            Revenue
                          </p>
                          <p className="text-2xl font-bold text-foreground">
                            {formatCurrency(stats.revenue)}
                          </p>
                          <p className="text-xs text-success flex items-center mt-1">
                            <TrendingUp className="h-3 w-3 mr-1" />
                            +15% from last month
                          </p>
                        </div>
                        <DollarSign className="h-8 w-8 text-success" />
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-gradient-card shadow-card border-0 hover:shadow-elegant transition-all duration-300">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm text-muted-foreground">
                            Pending
                          </p>
                          <p className="text-2xl font-bold text-foreground">
                            {stats.pendingBookings}
                          </p>
                          <p className="text-xs text-muted-foreground flex items-center mt-1">
                            <Clock className="h-3 w-3 mr-1" />
                            Need attention
                          </p>
                        </div>
                        <Clock className="h-8 w-8 text-accent" />
                      </div>
                    </CardContent>
                  </Card>
                </div>
              ) : (
                <div className="text-center py-8">
                  <BarChart3 className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">
                    Analytics dashboard will be implemented here
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};
