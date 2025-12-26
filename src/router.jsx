import { createBrowserRouter } from "react-router-dom";
import AppLayout from "./layouts/AppLayout";

import Dashboard from "./pages/app/Dashboard.jsx";
import Scenarios from "./pages/app/Scenarios.jsx";
import Telephony from "./pages/app/Telephony.jsx";
import Infra from "./pages/app/Infra.jsx";
import Users from "./pages/app/Users.jsx";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [
      { index: true, element: <Dashboard /> },
      { path: "scenarios", element: <Scenarios /> },
      { path: "telephony", element: <Telephony /> },
      { path: "infra", element: <Infra /> },
      { path: "users", element: <Users /> },
    ],
  },
]);
