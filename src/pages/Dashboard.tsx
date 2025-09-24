import { useState } from "react";
import { Shipment } from "../App";
import { motion } from "framer-motion";
import Footer from "../components/Footer";  // ✅ import Footer

interface DashboardProps {
  shipments: Shipment[];
  setShipments: React.Dispatch<React.SetStateAction<Shipment[]>>;
}

export default function Dashboard({ shipments, setShipments }: DashboardProps) {
  const [newShipment, setNewShipment] = useState({
    id: "",
    customer: "",
    status: "Pending",
    location: "",
  });

  const handleAddShipment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newShipment.id || !newShipment.customer || !newShipment.location) return;

    setShipments([...shipments, newShipment]);
    setNewShipment({ id: "", customer: "", status: "Pending", location: "" });
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Dashboard content */}
      <motion.div
        className="p-6 flex-grow"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="text-2xl font-bold mb-4">📦 Logistics Dashboard</h1>

        {/* Shipment cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          {shipments.map((s, i) => (
            <motion.div
              key={s.id}
              className="rounded-2xl shadow-md p-4 bg-white hover:shadow-lg transition"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.4 }}
            >
              <h2 className="font-semibold text-lg">{s.id}</h2>
              <p className="text-gray-600">Customer: {s.customer}</p>
              <p className="text-gray-600">Status: {s.status}</p>
              <p className="text-gray-500">Location: {s.location}</p>
            </motion.div>
          ))}
        </div>

        {/* Add new shipment form */}
        <form
          onSubmit={handleAddShipment}
          className="p-4 bg-white rounded-2xl shadow-md"
        >
          <h2 className="text-lg font-semibold mb-2">➕ Add New Shipment</h2>

          <input
            type="text"
            placeholder="Shipment ID"
            value={newShipment.id}
            onChange={(e) =>
              setNewShipment({ ...newShipment, id: e.target.value })
            }
            className="border p-2 rounded w-full mb-2"
            required
          />

          <input
            type="text"
            placeholder="Customer Name"
            value={newShipment.customer}
            onChange={(e) =>
              setNewShipment({ ...newShipment, customer: e.target.value })
            }
            className="border p-2 rounded w-full mb-2"
            required
          />

          <input
            type="text"
            placeholder="Location"
            value={newShipment.location}
            onChange={(e) =>
              setNewShipment({ ...newShipment, location: e.target.value })
            }
            className="border p-2 rounded w-full mb-2"
            required
          />

          <select
            value={newShipment.status}
            onChange={(e) =>
              setNewShipment({ ...newShipment, status: e.target.value })
            }
            className="border p-2 rounded w-full mb-2"
          >
            <option>Pending</option>
            <option>In Transit</option>
            <option>Delivered</option>
          </select>

          <button
            type="submit"
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
          >
            Add Shipment
          </button>
        </form>
      </motion.div>

      {/* ✅ Reusable Footer */}
      <Footer />
    </div>
  );
}
