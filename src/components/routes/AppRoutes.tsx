
import { createBrowserRouter } from "react-router-dom";

import MainLayout from "../layout/Mainlayout.component";
import Home from "../home/Home.cpmponent";
import About from "../about/About.component";

export const router = createBrowserRouter(
  [
    {
      path: "/",
      element: <MainLayout />,
      children: [
        {
          index: true,
          element: <Home />,
        },
        {
          path: "about",
          element: <About />,
        },
      ],
    },
  ],
  {
    basename: import.meta.env.BASE_URL,
  }
);
