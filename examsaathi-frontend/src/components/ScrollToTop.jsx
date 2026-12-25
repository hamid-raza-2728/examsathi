import { useLayoutEffect } from "react";
import { useLocation } from "react-router-dom";

function scrollWindowToTop() {
  window.scrollTo(0, 0);
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;
}

function ScrollToTop() {
  const { pathname, search, hash, key } = useLocation();

  useLayoutEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }

    if (hash && hash !== "#top") {
      const targetId = decodeURIComponent(hash.slice(1));
      const scrollToTarget = () => {
        const element = document.getElementById(targetId);
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
          return true;
        }
        return false;
      };

      if (!scrollToTarget()) {
        const frameId = window.requestAnimationFrame(() => {
          if (!scrollToTarget()) {
            scrollWindowToTop();
          }
        });
        return () => window.cancelAnimationFrame(frameId);
      }

      return undefined;
    }

    scrollWindowToTop();
    return undefined;
  }, [pathname, search, hash, key]);

  return null;
}

export default ScrollToTop;
