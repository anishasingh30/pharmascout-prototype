import { BrowserRouter, Routes, Route } from "react-router-dom";
import Landing from "./pages/Landing";
import HowItWorks from "./pages/HowItWorks";
import Workflow from "./pages/Workflow";
import LiveDemo from "./pages/LiveDemo";
import Reports from "./pages/Reports";
import
  './App.css';
export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/how" element={<HowItWorks />} />
        <Route path="/workflow" element={<Workflow />} />
        <Route path="/demo" element={<LiveDemo />} />
        <Route path="/reports" element={<Reports />} />
      </Routes>
    </BrowserRouter>
  );
}
