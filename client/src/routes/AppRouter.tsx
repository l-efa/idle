import { Routes, Route } from "react-router-dom";

import { appRoutes } from "./routes";
import { ProtectedRoute } from "./ProtectedRoute";
import { AdminRoute } from "./AdminRoute";

export const AppRouter = () => {
  return (
    <Routes>
      {appRoutes.map(({ path, element, type }) => {
        let wrappedElement = element;

        if (type === "private") {
          wrappedElement = <ProtectedRoute>{element}</ProtectedRoute>;
        } else if (type === "admin") {
          wrappedElement = <AdminRoute>{element}</AdminRoute>;
        }

        return <Route key={path} path={path} element={wrappedElement} />;
      })}
    </Routes>
  );
};
