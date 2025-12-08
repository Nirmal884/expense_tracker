import * as React from "react";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

interface ComponentProps {
  children: React.ReactNode;
}

const ProtectedRoutes: React.FC<ComponentProps> = ({ children }) => {
  const navigate = useNavigate();
  const isAuthenticated: boolean = true;

  useEffect(() => {
    if (!isAuthenticated) {
      navigate("/login");
    }
  }, [isAuthenticated, navigate]);

  if (isAuthenticated) {
    return <>{children}</>;
  }

  return null;
};

export default ProtectedRoutes;
