import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// React Router keeps the old scroll position, so reset it on every page change
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export default ScrollToTop;
