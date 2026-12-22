"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function ScrollFx() {
  const pathname = usePathname();
  useEffect(() => {
    const seg = (pathname || "").split("/")[1];
    const fa = seg === "fa";
    document.documentElement.lang = fa ? "fa" : "en";
    document.documentElement.dir = fa ? "rtl" : "ltr";
  }, [pathname]);
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    const t = setTimeout(() => {
      document
        .querySelectorAll("main h2, main h3, main section")
        .forEach((el) => {
          if (!el.classList.contains("reveal")) {
            el.classList.add("reveal");
            io.observe(el);
          }
        });
      document.querySelectorAll("main img").forEach((img) => {
        const p = img.parentElement;
        if (p && getComputedStyle(p).overflow === "hidden") {
          img.classList.add("ken");
        }
      });
    }, 80);
    return () => {
      clearTimeout(t);
      io.disconnect();
    };
  }, [pathname]);
  return null;
}