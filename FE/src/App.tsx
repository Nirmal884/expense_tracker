import * as React from "react";
import Login from "./Auth/login";
import "./App.css";
import SignUp from "./Auth/signUp";
import { Routes } from "react-router";
import { Route } from "react-router";
import ProtectedRoutes from "./Auth/protectedRoute";
import DashboardLayout from "./layout/dashboardlayout";

const App: React.FC = () => {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<SignUp />} />

      <Route
        path="/*"
        element={
          <ProtectedRoutes>
            <DashboardLayout />
          </ProtectedRoutes>
        }
      />

      <Route path="*" element={<h1>NOT FOUND</h1>} />
    </Routes>
  );
};

export default App;
