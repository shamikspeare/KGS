import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import kgs from "../assets/kgs.png";


const Navbar = () => {
  const [active, setActive] = useState("#home-hero");

  const links = [
    { href: "/", label: "Home", type: "route" },
    { href: "/about-us", label: "About Us", type: "route" },
    { href: "/projects", label: "Projects", type: "route" },
    { href: "#contact", label: "Contact", type: "hash" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const contactSection = document.getElementById("contact");
      if (contactSection) {
        const rect = contactSection.getBoundingClientRect();
        const isVisible = rect.top < window.innerHeight && rect.bottom >= 0;

        if (isVisible) {
          if (active !== "#contact") {
            setActive("#contact");
            window.history.replaceState(null, null, "#contact");
          }
        } else if (active === "#contact") {
          setActive("/");
          window.history.replaceState(null, null, window.location.pathname);
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [active]);

  return (
    <div className="fixed left-0 w-full flex items-center justify-between px-3 py-2 z-50 top-2">
      {/* left logo */}
      <div className="bg-white/20 backdrop-blur-sm border border-white/30 shadow-md w-14 h-14 sm:w-14 sm:h-14 rounded-sm flex items-center justify-center text-white font-bold md:ml-5 ">
        <img src={kgs} alt="logo" className="w-12 h-12 " />
      </div>

      {/* navbar */}
      <div className="absolute left-1/2 transform -translate-x-1/2 flex justify-center 
                    space-x-2 sm:space-x-6
                    bg-white/20 backdrop-blur-sm border border-white/30 
                    px-5 sm:px-6 py-1 sm:py-2 
                    rounded-lg shadow-md 
                    w-[70%] sm:w-auto 
                    text-[8px] sm:text-base
                    ml-2 lg:ml-0  ">
        {links.map((link) => {
          let finalLink = link;
          if (active === "#contact" && link.label === "Home") {
            finalLink = { ...link, href: "#home-hero", type: "hash" };
          }

          return finalLink.type === "route" ? (
            <Link
              key={finalLink.href}
              to={finalLink.href}
              onClick={() => setActive(finalLink.href)}
              className={`px-1 sm:px-3 py-1 rounded-md transition-colors duration-200 
              ${active === finalLink.href
                  ? "bg-slate-500/30 text-black"
                  : "hover:bg-slate-300/30 text-black"
                }`}
            >
              {finalLink.label}
            </Link>
          ) : (
            <a
              key={finalLink.href}
              href={finalLink.href}
              onClick={() => setActive(finalLink.href)}
              className={`px-1 sm:px-3 py-1 rounded-md transition-colors duration-200 
              ${active === finalLink.href
                  ? "bg-slate-500/30 text-black"
                  : "hover:bg-slate-300/30 text-black"
                }`}
            >
              {finalLink.label}
            </a>
          );
        })}
      </div>
    </div>

  );
};

export default Navbar;

