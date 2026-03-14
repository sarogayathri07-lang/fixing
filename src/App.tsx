import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import ProtectedLayout from "./components/ProtectedLayout";
import PublicOnly from "./components/PublicOnly";
import Dashboard from "./pages/Dashboard";
import AddMeal from "./pages/AddMeal";
import History from "./pages/History";
import Login from "./pages/Login";
import Register from "./pages/Register";
import DietSuggestions from "./pages/DietSuggestions";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/login"
          element={
            <PublicOnly>
              <Login />
            </PublicOnly>
          }
        />
        <Route
          path="/register"
          element={
            <PublicOnly>
              <Register />
            </PublicOnly>
          }
        />

        <Route path="/" element={<ProtectedLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="add-meal" element={<AddMeal />} />
          <Route path="history" element={<History />} />
          <Route path="diet-suggestions" element={<DietSuggestions />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
