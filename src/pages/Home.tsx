import { ChevronLeft, ChevronRight } from "lucide-react";
import Arrows from "../components/Arrows/Arrows";
import { useSwipeable } from "react-swipeable";
import { Outlet, useLocation, useNavigate } from "react-router";

const pageNames: ["profile", "checkout", "countdown-timer", "tictactoe"] = ["profile", "checkout", "countdown-timer", "tictactoe"];

function Home() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const page = pageNames.find((name) => (name === "profile" ? pathname === "/" : pathname === `/${name}`)) ?? "profile";

  const gotoNextPage = () => {
    const nextPage = pageNames[(pageNames.indexOf(page) + 1) % pageNames.length];
    navigate(nextPage === "profile" ? "/" : `/${nextPage}`);
  };

  const gotoPrevPage = () => {
    const prevPage = pageNames[(pageNames.indexOf(page) - 1 + pageNames.length) % pageNames.length];
    navigate(prevPage === "profile" ? "/" : `/${prevPage}`);
  };

  const handlers = useSwipeable({
    onSwipedLeft: gotoNextPage,
    onSwipedRight: gotoPrevPage,
  });

  return (
    <>
      <Arrows gotoNextPage={gotoNextPage} gotoPrevPage={gotoPrevPage} />
      <div className="swipe-icon-container">
        <span className="swipe-hint">Demo pages · swipe</span>
        <div className="swipe-controls">
          <button type="button" className="swipe-btn" onClick={gotoPrevPage} aria-label="Previous demo page">
            <ChevronLeft className="swipe-icon" aria-hidden="true" />
          </button>
          <button type="button" className="swipe-btn" onClick={gotoNextPage} aria-label="Next demo page">
            <ChevronRight className="swipe-icon" aria-hidden="true" />
          </button>
        </div>
      </div>
      <div {...handlers} id="page-container">
        <Outlet />
      </div>
    </>
  );
}

export default Home;
