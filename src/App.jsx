import React, { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import ErrorBoundary from "./ErrorBoundary";

/* ===== COMMON COMPONENTS ===== */
const Header = lazy(() => import("./components/Header"));
const Footer = lazy(() => import("./components/Footer"));

/* ===== TASK 9 : LAZY ROUTES ===== */
const Home = lazy(() => import("./pages/Home"));
const About = lazy(() => import("./pages/About"));

/* ===== MINI PROJECT 1 : DASHBOARD ===== */
const DashboardHeader = lazy(() =>
  import("./dashboard/DashboardHeader")
);
const DashboardSidebar = lazy(() =>
  import("./dashboard/DashboardSidebar")
);
const DashboardContent = lazy(() =>
  import("./dashboard/DashboardContent")
);

/* ===== MINI PROJECT 2 : IMAGE GALLERY ===== */
const Gallery = lazy(() => import("./gallery/Gallery"));

/* ===== MINI PROJECT 3 : WEATHER APP ===== */
const CurrentWeather = lazy(() =>
  import("./weather/CurrentWeather")
);
const Forecast = lazy(() =>
  import("./weather/Forecast")
);

/* ===== MINI PROJECT 4 : E-COMMERCE ===== */
const ProductDetails = lazy(() =>
  import("./ecommerce/ProductDetails")
);
const Reviews = lazy(() =>
  import("./ecommerce/Reviews")
);
const Suggestions = lazy(() =>
  import("./ecommerce/Suggestions")
);

function App() {
  /* ===== TASK 11 : DYNAMIC IMPORT FUNCTION ===== */
  const loadUtil = async () => {
    const utils = await import("./utils/mathUtils");
    utils.add(10, 20);
  };

  return (
    <BrowserRouter>
      <ErrorBoundary>
        <Suspense fallback={<p>Loading...</p>}>

          <Header />

          {/* SIMPLE NAVIGATION */}
          <nav style={{ display: "flex", gap: "10px" }}>
            <Link to="/">Home</Link>
            <Link to="/about">About</Link>
            <Link to="/dashboard">Dashboard</Link>
            <Link to="/gallery">Gallery</Link>
            <Link to="/weather">Weather</Link>
            <Link to="/product">Product</Link>
          </nav>

          <Routes>
            {/* NORMAL ROUTES */}
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />

            {/* MINI PROJECT 1 */}
            <Route
              path="/dashboard"
              element={
                <>
                  <DashboardHeader />
                  <DashboardSidebar />
                  <DashboardContent />
                </>
              }
            />

            {/* MINI PROJECT 2 */}
            <Route path="/gallery" element={<Gallery />} />

            {/* MINI PROJECT 3 */}
            <Route
              path="/weather"
              element={
                <>
                  <CurrentWeather />
                  <Forecast />
                </>
              }
            />

            {/* MINI PROJECT 4 */}
            <Route
              path="/product"
              element={
                <>
                  <ProductDetails />
                  <Reviews />
                  <Suggestions />
                </>
              }
            />
          </Routes>

          {/* TASK 11 BUTTON */}
          <button onClick={loadUtil}>Load Utility</button>

          <Footer />

        </Suspense>
      </ErrorBoundary>
    </BrowserRouter>
  );
}

export default App;
