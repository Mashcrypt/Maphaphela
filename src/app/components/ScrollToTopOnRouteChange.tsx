import { useEffect } from "react";
import { useLocation } from "react-router";

/**
 * Scrolls to top of page on route change
 */
export function ScrollToTopOnRouteChange() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return null;
}
