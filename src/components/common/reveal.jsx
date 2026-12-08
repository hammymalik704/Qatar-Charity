import { useEffect, useRef, useState } from "react";

const hidden = {
  up: "translate-y-10 opacity-0",
  down: "-translate-y-10 opacity-0",
  left: "translate-x-10 opacity-0 rtl:-translate-x-10",
  right: "-translate-x-10 opacity-0 rtl:translate-x-10",
  zoom: "scale-90 opacity-0",
  fade: "opacity-0",
};

const Reveal = ({ children, animation = "up", delay = 0, className = "" }) => {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out ${
        shown ? "translate-x-0 translate-y-0 scale-100 opacity-100" : hidden[animation]
      } ${className}`}
    >
      {children}
    </div>
  );
};

export default Reveal;