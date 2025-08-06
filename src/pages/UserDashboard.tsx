import { Key, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/components/AuthContext";
import { Calendar, Clock, Plus, MapPin, User, Bell } from "lucide-react";
import { Link } from "react-router-dom";

interface Booking {
  id: String;
  service: string;
  date: string;
  time: string;
  location: string;
  status: "confirmed" | "pending" | "cancelled";
  provider: string;
}

export const UserDashboard = () => {
  // Profile edit popup state
  const [showProfilePopup, setShowProfilePopup] = useState(false);
  const { user } = useAuth();
  const [editProfile, setEditProfile] = useState({
    name: user?.name || "",
    email: user?.email || "",
  });

  // Load bookings from localStorage if available
  const [bookings, setBookings] = useState<Booking[]>(() => {
    const stored = localStorage.getItem("booking calender");
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch {
        // fallback to initial data if corrupted
        console.error("Failed to parse bookings from localStorage");
      }
    }
  });

  // Popup state
  const [showBookingPopup, setShowBookingPopup] = useState(false);
  const [newBooking, setNewBooking] = useState({
    id: 0,
    service: "",
    date: "",
    time: "",
    location: "",
    provider: "",
  });

  useEffect(() => {
    localStorage.setItem("booking calender", JSON.stringify(bookings));
  }, [bookings]);

  const upcomingBookings = bookings.filter(
    (booking) =>
      {
        return new Date(booking.date) >= new Date() && booking.status !== "cancelled";
      }
  );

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
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Edit Profile Popup */}
      {showProfilePopup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
          <div className="bg-white rounded-lg shadow-lg p-8 w-full max-w-md">
            <h2 className="text-xl font-bold mb-4">Edit Profile</h2>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                // Here you would update the user profile in state or send to API
                setShowProfilePopup(false);
              }}
              className="space-y-4"
            >
              <input
                type="text"
                placeholder="Name"
                className="w-full border rounded px-3 py-2"
                value={editProfile.name}
                onChange={(e) =>
                  setEditProfile({ ...editProfile, name: e.target.value })
                }
                required
              />
              <input
                type="email"
                placeholder="Email"
                className="w-full border rounded px-3 py-2"
                value={editProfile.email}
                onChange={(e) =>
                  setEditProfile({ ...editProfile, email: e.target.value })
                }
                required
              />
              <div className="flex gap-2 justify-end mt-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setShowProfilePopup(false)}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  variant="hero"
                  onClick={() => {
                    user.name = editProfile.name;
                    user.email = editProfile.email;
                  }}
                >
                  Save Changes
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
      {/* New Booking Popup */}
      {showBookingPopup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
          <div className="bg-white rounded-lg shadow-lg p-8 w-full max-w-md">
            <h2 className="text-xl font-bold mb-4">New Booking</h2>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                // Here you would add the booking to state or send to API
                setShowBookingPopup(false);
              }}
              className="space-y-4"
            >
              <input
                type="text"
                placeholder="Service"
                className="w-full border rounded px-3 py-2"
                value={newBooking.service}
                onChange={(e) =>
                  setNewBooking({ ...newBooking, service: e.target.value })
                }
                required
              />
              <input
                type="date"
                className="w-full border rounded px-3 py-2"
                value={newBooking.date}
                onChange={(e) =>
                  setNewBooking({ ...newBooking, date: e.target.value })
                }
                required
              />
              <input
                type="time"
                className="w-full border rounded px-3 py-2"
                value={newBooking.time}
                onChange={(e) =>
                  setNewBooking({ ...newBooking, time: e.target.value })
                }
                required
              />
              <input
                type="text"
                placeholder="Location"
                className="w-full border rounded px-3 py-2"
                value={newBooking.location}
                onChange={(e) =>
                  setNewBooking({ ...newBooking, location: e.target.value })
                }
                required
              />
              <input
                type="text"
                placeholder="Provider"
                className="w-full border rounded px-3 py-2"
                value={newBooking.provider}
                onChange={(e) =>
                  setNewBooking({ ...newBooking, provider: e.target.value })
                }
                required
              />
              <div className="flex gap-2 justify-end mt-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setShowBookingPopup(false)}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  variant="hero"
                  onClick={() => {
                    setBookings([
                      ...bookings,
                      {
                        ...newBooking,
                        id: (newBooking.id + 1).toString(),
                        status: "pending",
                      },
                    ]);
                    localStorage.setItem(
                      "booking calender",
                      JSON.stringify([
                        ...bookings,
                        {
                          ...newBooking,
                          id: (newBooking.id + 1).toString(),
                          status: "pending",
                        },
                      ])
                    );
                    setShowBookingPopup(false);
                  }}
                >
                  Save Booking
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">
            Welcome back, {user?.name}!
          </h1>
          <p className="text-muted-foreground">
            Manage your appointments and bookings from your dashboard
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="bg-gradient-card shadow-card border-0">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Upcoming</p>
                  <p className="text-2xl font-bold text-foreground">
                    {upcomingBookings.length}
                  </p>
                </div>
                <Calendar className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-card shadow-card border-0">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">This Month</p>
                  <p className="text-2xl font-bold text-foreground">
                    {bookings.length}
                  </p>
                </div>
                <Clock className="h-8 w-8 text-accent" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-card shadow-card border-0">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Confirmed</p>
                  <p className="text-2xl font-bold text-foreground">
                    {bookings.filter((b) => b.status === "confirmed").length}
                  </p>
                </div>
                <Bell className="h-8 w-8 text-success" />
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Quick Actions */}
            <Card className="shadow-elegant">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Plus className="h-5 w-5" />
                  Quick Actions
                </CardTitle>
                <CardDescription>
                  Book a new appointment or manage existing ones
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-3">
                  <Button
                    variant="hero"
                    className="flex-1 min-w-[200px]"
                    onClick={() => setShowBookingPopup(true)}
                  >
                    <Plus className="mr-2 h-4 w-4" />
                    Book New Appointment
                  </Button>
                  <Button variant="outline" className="flex-1 min-w-[200px]">
                    <Calendar className="mr-2 h-4 w-4" />
                    <Link to="/user/bookings">View Calendar</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Upcoming Bookings */}
            <Card className="shadow-elegant">
              <CardHeader>
                <CardTitle>Upcoming Appointments</CardTitle>
                <CardDescription>
                  Your next {upcomingBookings.length} scheduled appointments
                </CardDescription>
              </CardHeader>
              <CardContent>
                {upcomingBookings.length > 0 ? (
                  <div className="space-y-4">
                    {upcomingBookings.map((booking) => (
                      <div
                        key={booking.id}
                        className="p-4 border border-border rounded-lg hover:shadow-card transition-all duration-200 bg-gradient-card"
                      >
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <h3 className="font-semibold text-foreground text-lg">
                              {booking.service}
                            </h3>
                            <p className="text-sm text-muted-foreground flex items-center mt-1">
                              <User className="h-3 w-3 mr-1" />
                              with {booking.provider}
                            </p>
                          </div>
                          <Badge
                            variant={getStatusColor(booking.status) as any}
                          >
                            {booking.status}
                          </Badge>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-muted-foreground">
                          <div className="flex items-center">
                            <Calendar className="h-4 w-4 mr-2 text-primary" />
                            {formatDate(booking.date)}
                          </div>
                          <div className="flex items-center">
                            <Clock className="h-4 w-4 mr-2 text-primary" />
                            {booking.time}
                          </div>
                          <div className="flex items-center md:col-span-2">
                            <MapPin className="h-4 w-4 mr-2 text-primary" />
                            {booking.location}
                          </div>
                        </div>

                        <div className="flex gap-2 mt-4">
                          <Button variant="outline" size="sm">
                            Reschedule
                          </Button>
                          <Button variant="ghost" size="sm">
                            Cancel
                          </Button>
                          <Button variant="ghost" size="sm">
                            View Details
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <Calendar className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">
                      No upcoming appointments
                    </p>
                    <Button
                      variant="hero"
                      className="mt-4"
                      onClick={() => setShowBookingPopup(true)}
                    >
                      Book Your First Appointment
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Profile Summary */}
            <Card className="shadow-elegant">
              <CardHeader>
                <CardTitle>Profile</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div>
                    <p className="text-sm text-muted-foreground">Name</p>
                    <p className="font-medium">{user?.name}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Email</p>
                    <p className="font-medium">{user?.email}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">
                      Account Type
                    </p>
                    <Badge variant="secondary">{user?.role}</Badge>
                  </div>
                  <Button
                    variant="outline"
                    className="w-full mt-4"
                    onClick={() => setShowProfilePopup(true)}
                  >
                    Edit Profile
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Recent Activity */}
            <Card className="shadow-elegant">
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-success rounded-full"></div>
                    <span>Booking confirmed for Feb 15</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-accent rounded-full"></div>
                    <span>New appointment request</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <span>Profile updated</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};
