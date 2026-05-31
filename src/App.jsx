import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import CreateDonation from "./pages/CreateDonation";
import Donations from "./pages/Donations";
import ProtectedRoute from "./components/ProtectedRoute";
import RoleProtectedRoute from "./components/RoleProtectedRoute";
import Unauthorized from "./pages/Unauthorized";
import PageNotFound from "./pages/PageNotFound";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />

        <Route path="/register" element={<Register />} />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/create-donation"
          element={
            <RoleProtectedRoute allowedRoles={["HOTEL"]}>
              <CreateDonation />
            </RoleProtectedRoute>
          }
        />
        <Route path="/unauthorized" element={<Unauthorized />} />

        <Route path="*" element={<PageNotFound />} />

        <Route
          path="/donations"
          element={
            <RoleProtectedRoute allowedRoles={["NGO", "VOLUNTEER", "ADMIN"]}>
              <Donations />
            </RoleProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
