import { useState, useEffect } from "react";
import { Shipment } from "../App";
import { motion } from "framer-motion";
import { FaBox, FaTruck, FaCheckCircle } from "react-icons/fa";
import Footer from "../components/Footer"; // ✅ Import footer

interface TrackingProps {
  shipments: Shipment[];
}

export default function Tracking({ shipments }: TrackingProps) {
  const [query, setQuery] = useState("");
  const [liveShipments, setLiveShipments] = useState(
    shipments.map((s) => ({ ...s, lastUpdated: new Date() }))
  );

  const statusSteps = ["Pending", "In Transit", "Delivered"];

  // Rotate shipment statuses automatically + update timestamp
  useEffect(() => {
    const interval = setInterval(() => {
      setLiveShipments((prev) =>
        prev.map((s) => {
          const currentIndex = statusSteps.findIndex(
            (step) => step.toLowerCase() === s.status.toLowerCase()
          );
          const nextStatus =
            statusSteps[(currentIndex + 1) % statusSteps.length];
          return { ...s, status: nextStatus, lastUpdated: new Date() };
        })
      );
    }, 5000); // every 5s update

    return () => clearInterval(interval);
  }, []);

  const filtered = liveShipments.filter(
    (s) =>
      s.id.toLowerCase().includes(query.toLowerCase()) ||
      s.customer.toLowerCase().includes(query.toLowerCase()) ||
      s.status.toLowerCase().includes(query.toLowerCase()) ||
      s.location.toLowerCase().includes(query.toLowerCase())
  );

  const getStatusIndex = (status: string) =>
    statusSteps.findIndex((s) => s.toLowerCase() === status.toLowerCase());

  return (
    <div className="flex flex-col min-h-screen">
      {/* Main tracking content */}
      <div className="p-6 flex-grow">
        <h1 className="text-2xl font-bold mb-4">🔍 Live Shipment Tracking</h1>

        {/* Search bar */}
        <input
          type="text"
          placeholder="Search by ID, Customer, Status, or Location..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="border p-2 rounded w-full mb-6 shadow-sm"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtered.length === 0 ? (
            <p className="text-gray-500">No matching shipments found.</p>
          ) : (
            filtered.map((s) => {
              const currentStep = getStatusIndex(s.status);

              return (
                <motion.div
                  key={s.id}
                  className="rounded-2xl shadow-md p-6 bg-white hover:shadow-lg transition"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                >
                  <h2 className="font-semibold text-lg mb-2">{s.id}</h2>
                  <p className="text-gray-600">Customer: {s.customer}</p>
                  <p className="text-gray-600 mb-4">Location: {s.location}</p>

                  {/* Timeline progress */}
                  <div className="flex items-center justify-between relative">
                    {statusSteps.map((step, i) => (
                      <div key={step} className="flex-1 flex flex-col items-center">
                        <motion.div
                          className={`w-10 h-10 rounded-full flex items-center justify-center z-10 
                            ${
                              i <= currentStep
                                ? "bg-blue-500 text-white"
                                : "bg-gray-200 text-gray-500"
                            }`}
                          animate={{ scale: i === currentStep ? 1.2 : 1 }}
                          transition={{ type: "spring", stiffness: 300 }}
                        >
                          {i === 0 && <FaBox />}
                          {i === 1 && <FaTruck />}
                          {i === 2 && <FaCheckCircle />}
                        </motion.div>
                        <span className="text-sm mt-2">{step}</span>
                      </div>
                    ))}

                    {/* Progress bar background */}
                    <div className="absolute top-5 left-0 w-full h-1 bg-gray-200 -z-10"></div>

                    {/* Animated progress bar */}
                    <motion.div
                      className="absolute top-5 left-0 h-1 bg-blue-500 -z-10"
                      initial={{ width: 0 }}
                      animate={{
                        width: `${(currentStep / (statusSteps.length - 1)) * 100}%`,
                      }}
                      transition={{ duration: 0.6 }}
                    ></motion.div>
                  </div>

                  {/* Last updated timestamp */}
                  <p className="text-xs text-gray-500 mt-4">
                    ⏱ Last updated: {s.lastUpdated.toLocaleTimeString()}
                  </p>
                </motion.div>
              );
            })
          )}
        </div>
      </div>

      {/* ✅ Reusable Footer */}
      <Footer />
    </div>
  );
}
