import Navbar from "./Navbar";
import Footer from "./Footer";

const MainLayout = ({ children }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#E9EEF2] via-white to-[#E9EEF2] text-[#326789]">
      <Navbar />

      <div className="pt-24 px-6 max-w-7xl mx-auto">
        {children}
      </div>
      <Footer />
    </div>
  );
};

export default MainLayout;