"use client";

import { useEffect, useRef } from "react";

export default function ScrollReveal({ children }) {
  const ref = useRef(null);

  useEffect(() => {
    const element = ref.current;

    if (
      !element ||
      !("IntersectionObserver" in window)
    ) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          element.classList.add("is-visible");
          observer.unobserve(element);
        }
      },
      { rootMargin: "0px 0px -48px 0px", threshold: 0.1 },
    );

    element.classList.add("reveal-ready");
    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return <div ref={ref}>{children}</div>;
}
