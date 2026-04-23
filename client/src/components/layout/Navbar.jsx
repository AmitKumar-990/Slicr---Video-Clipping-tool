import { Link, useLocation } from "react-router-dom";

const Navbar = () => {
  const location = useLocation();

  const linkStyle = (path) =>
    `transition font-medium ${
      location.pathname === path
        ? "text-[#E65C4F]"
        : "text-[#326789] hover:text-[#E65C4F]"
    }`;

  return (
    <div className="fixed top-0 left-0 w-full z-50 bg-[#E9EEF2] shadow-sm border-b border-[#d6dde3]">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* LOGO */}
        <Link
          to="/"
          className="text-3xl font-bold text-[#326789] tracking-wide"
        >
          Slicr
        </Link>

        {/* NAV LINKS */}
        <div className="flex items-center gap-8 text-m">
          <Link to="/" className={linkStyle("/")}>
            Upload
          </Link>

          <Link to="/editor" className={linkStyle("/editor")}>
            Editor
          </Link>

          {/* CTA BUTTON */}
          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            className="px-4 py-2 rounded-lg bg-[#E65C4F] text-white text-sm font-medium hover:opacity-90 transition"
          >
            GitHub
          </a>
        </div>
      </div>
    </div>
  );
};

export default Navbar;