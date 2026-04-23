const Footer = () => {
  return (
    <footer className="bg-white border-t border-[#e3e8ee] mt-20">
      <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col md:flex-row justify-between items-center gap-6">

        {/* BRAND */}
        <div className="text-center md:text-left">
          <h2 className="text-3xl font-bold text-[#326789]">
            Slicr
          </h2>
          <p className="text-sm text-[#78A6C8] mt-1">
            Smart video clipping made simple
          </p>
        </div>

        {/* LINKS */}
        <div className="flex gap-8 text-sm">
          <a
            href="#"
            className="text-[#78A6C8] hover:text-[#326789] transition"
          >
            Privacy
          </a>

          <a
            href="#"
            className="text-[#78A6C8] hover:text-[#326789] transition"
          >
            Terms
          </a>

          <a
            href="#"
            className="text-[#78A6C8] hover:text-[#E65C4F] transition"
          >
            Contact
          </a>
        </div>

        {/* COPYRIGHT */}
        <div className="text-sm text-[#78A6C8] text-center md:text-right">
          © {new Date().getFullYear()} Slicr  
          <br className="hidden md:block" />
          All rights reserved
        </div>

      </div>
    </footer>
  );
};

export default Footer;