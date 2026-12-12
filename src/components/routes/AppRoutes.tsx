
import { createBrowserRouter } from "react-router-dom";

import MainLayout from "../layout/Mainlayout.component";
import Home from "../home/Home.cpmponent";
import About from "../about/About.component";
import Contact from "../contact/Contact.component";
import Academics from "../academics/academics.component";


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
        {
          path: "contact",
          element: <Contact />,
        },
        {
          path: "academics",
          element: <Academics />,
        }
      ],
    },
  ],
  {
    basename: import.meta.env.BASE_URL,
  }
);
