import { RouterProvider } from "react-router-dom";
import { router } from "./components/routes/AppRoutes";

const NRVMApp = () => {
  return <RouterProvider router={router} />;
}

export default NRVMApp;