import {
  Card,
  CardContent,
  CardHeader,
  CardFooter,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useState } from "react";

interface Service {
  index?: string | number;
  name: string;
  description: string;
  price: number;
}

export const AdminServices = () => {
  const [Services, setServices] = useState<Service[]>(() => {
    return JSON.parse(localStorage.getItem("services") || "[]");
    });

  const [editingService, setEditingService] = useState<Service | null>(null);
  return (
    <>
      <h1 className="text-3xl font-bold text-center my-4 text-primary mt-5">
        Admin Services
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4">
        {Services.map(
          (
            services: {
              i: any;
              name: string;
              description: string;
              price: number;
            },
            i
          ) => (
            <Card>
              <CardHeader title="Service 1">
                <h2 className="text-lg text-primary text-center">
                  {services.name}
                </h2>
              </CardHeader>
              <hr></hr>
              <CardContent className="text-center mt-5">
                <p>{services.description}</p>
                <h4>Price: ${services.price}</h4>
              </CardContent>
              <CardFooter className="flex justify-between">
                <Button
                  variant="outline"
                  onClick={() => {
                    setEditingService({
                      index: i,
                      name: services.name,
                      description: services.description,
                      price: services.price,
                    });
                  }}
                >
                  Edit
                </Button>
                <Button
                  variant="destructive"
                  onClick={() => {
                    const newServices = Services.filter(
                      (_, index) => index != i
                    );
                    setServices(newServices);
                    localStorage.setItem(
                      "services",
                      JSON.stringify(newServices)
                    );
                  }}
                >
                  Delete
                </Button>
              </CardFooter>
            </Card>
          )
        )}
      </div>

      {/* Edit Service Modal */}
      {editingService && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
          <Card className="w-full max-w-md">
            <CardHeader>
              <h2 className="text-lg font-bold">Edit Service</h2>
            </CardHeader>
            <CardContent>
              <form className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Name</label>
                  <input
                    type="text"
                    className="w-full p-2 border rounded"
                    value={editingService.name}
                    onChange={(e) =>
                      setEditingService({
                        ...editingService,
                        name: e.target.value,
                      })
                    }
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">
                    Description
                  </label>
                  <textarea
                    className="w-full p-2 border rounded"
                    value={editingService.description}
                    onChange={(e) =>
                      setEditingService({
                        ...editingService,
                        description: e.target.value,
                      })
                    }
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">
                    Price
                  </label>
                  <input
                    type="number"
                    className="w-full p-2 border rounded"
                    value={editingService.price}
                    onChange={(e) =>
                      setEditingService({
                        ...editingService,
                        price: Number(e.target.value),
                      })
                    }
                  />
                </div>
              </form>
            </CardContent>
            <CardFooter className="flex justify-end space-x-2">
              <Button variant="outline" onClick={() => setEditingService(null)}>
                Cancel
              </Button>
              <Button
                onClick={() => {
                  const newServices = [...Services];
                  newServices[editingService.index] = {
                    name: editingService.name,
                    description: editingService.description,
                    price: editingService.price,
                  };
                  setServices(newServices);
                  localStorage.setItem("services", JSON.stringify(newServices));
                  setEditingService(null);
                }}
              >
                Save Changes
              </Button>
            </CardFooter>
          </Card>
        </div>
      )}
    </>
  );
};
