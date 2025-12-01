import { BrowserRouter, Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import Add from "./pages/Add";
import Update from "./pages/Update";
import Delete from "./pages/Delete";
import View from "./pages/View";

export default function App() {
  return (
    <BrowserRouter>
      <div className="app-root">
        <Sidebar />
        <div className="main-area">
          <Navbar />
          <div className="page-content">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/add" element={<Add />} />
              <Route path="/update" element={<Update />} />
              <Route path="/delete" element={<Delete />} />
              <Route path="/view" element={<View />} />
            </Routes>
          </div>
        </div>
      </div>
    </BrowserRouter>
  );
}
