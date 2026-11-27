import { createBrowserRouter } from "react-router-dom";

import MainLayout from "../layout/Mainlayout.component";

import Home from "../home/Home.cpmponent";
import About from "../about/About.component";
// import About from "../pages/About";
// import Academics from "../pages/Academics";
// import Contact from "../pages/Contact";
// import NotFound from "../pages/NotFound";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,

    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "/about",
        element: <About />,
      }

    ],
  },
//   {
//     path: "*",
//     element: <NotFound />,
//   },
]);