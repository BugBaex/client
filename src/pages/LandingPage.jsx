import { useEffect, useRef, useContext } from "react";
// Removed gendered consumer imagery (kid/men/women) from legacy retail theme.
import Card from "../components/Card";
import Container from "../components/Container";
import Countdown from "../components/Countdown";
import BannerSection from "../components/BannerSection";
import FeaturedIcon from "../components/FeaturedIcon";
import LandingBanner from "../components/LandingBanner";
import "../styles/landingpage.css";
import { useLocation } from "react-router-dom";
import { LoadingContext } from "./HomeLayout";

const LandingPage = () => {
  const { data, setData } = useContext(LoadingContext);
  const trendingRef = useRef(null);
  const scrollToTop = () => {
    trendingRef.current.scrollIntoView({ behavior: "smooth" });
  };
  const location = useLocation();
  useEffect(() => {
    if (location.state?.scrollToTop) {
      scrollToTop();
    }
  }, [location.state]);

  return (
    <>
       <LandingBanner /> 

      {/* Removed legacy retail gender segmentation. Potential replacement: category spotlight / sustainability stats */}
   {/*    <section id="material-categories" className="title">
        <h1>Explore Material Streams</h1>
        <h2>Browse surplus & by‑products ready for reuse</h2>
      </section> */}

{/*       <section id="trending" className="title">
        <h1>Recently Added Materials</h1>
        <h2>Fresh listings from partner facilities</h2>
      </section>

      <Container /> */}

{/*       {data?.featured && data.featured.length > 0 && (
        <>
          <section id="featuredProd" className="title">
            <h1>Featured Material Lots</h1>
            <h2>High quality streams with strong reuse potential</h2>
          </section>

          <section className="Featured-products">
            <div className="product-container">
              {data.featured.map((item) => {
                return <Card key={item._id} {...item} />;
              })}
            </div>
          </section>
        </>
      )}

      <Countdown /> */}
      <div ref={trendingRef} style={{ marginBottom: "15px" }}></div>
      {data?.trending && data.trending.length > 0 && (
        <>
          <section className="title">
            <h1>High Demand Right Now</h1>
            <h2>Materials other buyers are securing fast</h2>
          </section>
          <section className="Featured-products">
            <div className="product-container">
              {data.trending.map((item) => {
                return <Card key={item._id} {...item} />;
              })}
            </div>
          </section>
        </>
      )}
      <FeaturedIcon />
      <BannerSection />
    </>
  );
};

export default LandingPage;
