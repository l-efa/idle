import type { JSX } from "react";

import LoginPage from "../Pages/LoginPage/LoginPage";
import RegisterPage from "../Pages/RegisterPage/RegisterPage";
import NotFound from "../Pages/NotFound/NotFound";

import Hub from "../Pages/Hub/Hub";

export interface AppRoute {
  path: string;
  element: JSX.Element;
  type: "public" | "private" | "admin";
}

export const appRoutes: AppRoute[] = [
  // public routes
  { path: "/", element: <LoginPage />, type: "public" },
  { path: "/register", element: <RegisterPage />, type: "public" },
  { path: "*", element: <NotFound />, type: "public" },

  // private routes
  { path: "/hub", element: <Hub />, type: "private" },
];
