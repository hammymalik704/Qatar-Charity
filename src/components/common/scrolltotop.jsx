import { useEffect } from "react";

const ScrollToTop = ({ location }) => {
  const { pathname, hash } = location;

  useEffect(() => {
    if (!hash) return undefined;
    const timer = setTimeout(() => {
      const target = document.getElementById(hash.slice(1));
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      else window.scrollTo(0, 0);
    }, 120);
    return () => clearTimeout(timer);
  }, [pathname, hash]);

  return null;
};

export default ScrollToTop;
