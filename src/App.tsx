import { Route, Routes, useLocation } from "react-router-dom";
import "@/assets/css/main.scss";
import Auth from "./auth/auth";
import { useEffect } from "react";
import Landing from "./landing/landing";
import Admin from "./admin/admin";
import AppInner from "./app/app-inner";
import Checkin from "./checkin/checkin";
import { AuthProvider } from "./contexts/AuthContext";

const App: React.FC = () => {
  const location = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);

  return (
    <AuthProvider>
      <Routes>
        <Route path="" element={<Landing />} />
        <Route path="/auth/*" element={<Auth />} />
        <Route path="/app/*" element={<AppInner />} />
        <Route path="/admin/*" element={<Admin />} />
        <Route path="/checkin" element={<Checkin />} />
      </Routes>
    </AuthProvider>
  );
};

export default App;
