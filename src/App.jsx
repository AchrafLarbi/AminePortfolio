import { useEffect, useRef } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
  useNavigationType,
} from "react-router-dom";

import Footer from "./components/layout/Footer";
import Header from "./components/layout/Header";
import LandingPage from "./pages/LandingPage";
import PortfolioPage from "./pages/PortfolioPage";

// Goes to the right section after a click on a link such as "/#services", from any page,
// and back to the top when the page changes.
function ScrollManager() {
  const { pathname, hash, key } = useLocation();
  const action = useNavigationType();
  const previousPath = useRef(null);

  useEffect(() => {
    const firstLoad = previousPath.current === null;
    const samePage = previousPath.current === pathname;
    previousPath.current = pathname;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const behavior = samePage && !reduced ? "smooth" : "instant";
    const target = hash && document.getElementById(decodeURIComponent(hash.slice(1)));

    if (target) {
      target.scrollIntoView({ behavior });
      target.focus({ preventScroll: true });
    } else if (action !== "POP") {
      window.scrollTo({ top: 0, behavior });
      if (!firstLoad) document.getElementById("contenu").focus({ preventScroll: true });
    }
  }, [pathname, hash, key, action]);

  return null;
}

const App = () => {
  return (
    <Router>
      <a
        href="#contenu"
        className="fixed left-4 top-3 z-50 -translate-y-24 bg-ink px-5 py-3 text-white focus:translate-y-0"
      >
        Aller au contenu
      </a>
      <Header />
      <main id="contenu" tabIndex={-1} className="pt-[--header]">
        <Routes>
          <Route path="/portfolio" element={<PortfolioPage />} />
          <Route path="*" element={<LandingPage />} />
        </Routes>
      </main>
      <Footer />
      <ScrollManager />
    </Router>
  );
};

export default App;
