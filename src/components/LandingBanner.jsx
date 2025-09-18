import image from "../Images/assortment-dirty-dumped-objects.jpg"; // Placeholder illustration – replace with circular economy / industrial graphic later

const LandingBanner = () => {
  return (
    <section className="landing-banner">
      {/* decorative lines added above the hero image */}
      <div className="decorative-lines" aria-hidden="true">
        <span className="line" />
        <span className="line" />
        <span className="line" />
      </div>

      <div>
        <div className="banner-content">
        {/* ✅ New content section above the image */}
        {/* <div className="text-content">
          <h1>Industrial By-Product Exchange</h1>
          <p>
            Turning waste into opportunity — connect small industries with large
            manufacturers for a sustainable future.
          </p>
        </div> */}
      </div>
        <img
          style={{ width: "100%", height: "30%", display: "flex" }}
          className="main-img"
          src={image}
          alt="Illustration symbolizing circular reuse of industrial materials"
          loading="lazy"
        />
      </div>
    </section>
  );
};

export default LandingBanner;


 