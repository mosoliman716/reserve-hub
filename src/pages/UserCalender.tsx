import { Card, CardContent, CardFooter } from "@/components/ui/card";

export function UserCalender() {
  const userBookings =
    JSON.parse(localStorage.getItem("booking calender")) || [];

  return (
    <>
      <h1 className="text-4xl font-bold text-primary m-10 text-center">
        My Bookings
      </h1>
      <div className="flex flex-wrap gap-4 justify-between">
        {userBookings.length === 0 ? (
          <div>No bookings found.</div>
        ) : (
          userBookings.map((booking, i) => (
            <Card
              key={i}
              className="sm:min-w-[250px] w-[420px] mt-5 rounded-lg"
            >
              <CardContent>
                <h2 className="text-3xl font-bold text-primary m-3 text-center">
                  Booking {i + 1}
                </h2>
                {Object.entries(booking).map(([key, value]) => (
                  <div key={key} className="flex justify-between mt-2">
                    <strong className="text-primary font-bold">{key}:</strong>{" "}
                    {String(value)}
                  </div>
                ))}
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </>
  );
}
