import { Outlet } from "react-router-dom";
import Navbar from "./Navbar.component";
import Footer from "./Footer.component";

const MainLayout = () => {
  return (
    <>
      <Navbar />

      <main className="pt-20">
        <Outlet />
      </main>

      <Footer />
    </>
  );
};

export default MainLayout;