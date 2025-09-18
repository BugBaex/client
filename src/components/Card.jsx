import { Link } from "react-router-dom";
import Star from "./Star";
import { memo } from "react";
const Card = (data) => {
  const toTitleCase = (word = "") =>
    word
      .split(" ")
      .map((w) => w.substring(0, 1).toUpperCase() + w.substring(1))
      .join(" ");

  return (
    <div className="card-container">
      <Link to={`/product/${data.slug}`} style={{ textDecoration: "none" }}>
        <div className="image-div">
          <img src={data.image} alt="image" height="240px" loading="lazy" />
        </div>
      </Link>
      <div className="desc">
        <Link to={`/product/${data.slug}`} style={{ textDecoration: "none" }}>
          {data.supplierName ? <h5>{data.supplierName}</h5> : null}
          <h6>{toTitleCase(data.name)}</h6>
        </Link>
        <div className="star">
          {<Star rating={data.ratingScore / data.ratings.length || 0} />}
        </div>
        <h4>
          ₹ {data.price} <span style={{ fontSize: "12px" }}>/ {data.unit}</span>
        </h4>
        <p style={{ fontSize: "12px", margin: "4px 0" }}>
          Qty: {data.quantityAvailable ?? 0} {data.unit}
          {data.location ? ` • ${data.location}` : ""}
        </p>
      </div>
    </div>
  );
};

export default memo(Card);
