import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import Tracking from "./pages/Tracking";
import { useState } from "react";

export interface Shipment {
  id: string;
  customer: string;
  status: string;
  location: string;
}

export default function App() {
  const [shipments, setShipments] = useState<Shipment[]>([
    { id: "SHP001", customer: "John Doe", status: "Pending", location: "Lagos" },
    { id: "SHP002", customer: "Jane Smith", status: "In Transit", location: "Abuja" },
    { id: "SHP003", customer: "Mark Wilson", status: "Delivered", location: "Port Harcourt" },
  ]);

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route
        path="/dashboard"
        element={<Dashboard shipments={shipments} setShipments={setShipments} />}
      />
      <Route path="/tracking" element={<Tracking shipments={shipments} />} />
      <Route path="*" element={<p className="p-6">Page not found</p>} />
    </Routes>
  );
}
