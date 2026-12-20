import { Outlet } from "react-router-dom";
import Navbar from "../components/front-end/Navbar";
import Footer from "../components/front-end/Footer";
import GlobalBackground from "../components/front-end/GlobalBackground";

export default function PublicLayout() {
  return (
    <div className="relative isolate min-h-screen bg-[#030604] text-[#F1F5EF]">
      {/* Global Animated Background */}
      <GlobalBackground />

      {/* Website Content */}
      <div className="relative z-10">
        <header>
          <Navbar />
        </header>

        <Outlet />

        <footer>
          <Footer />
        </footer>
      </div>
    </div>
  );
}