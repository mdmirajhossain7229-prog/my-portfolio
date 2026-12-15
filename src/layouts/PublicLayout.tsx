

import { Outlet } from "react-router-dom";
import Navbar from "../components/front-end/Navbar";
import Footer from "../components/front-end/Footer";

export default function PublicLayout() {
  return (
    <>
      <header>
        <Navbar />
      </header>

      <Outlet />

      <footer>
        <Footer />
      </footer>
    </>
  );
}

