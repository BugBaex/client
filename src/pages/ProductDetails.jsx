import { useNavigate, useParams } from "react-router-dom";
import "../styles/productDetails.css";
import { useEffect, useState } from "react";
import Axios from "../Axios";
import { toast } from "react-toastify";
import TriangleLoader from "../components/TriangleLoader";
import useAuth from "../../hooks/useAuth";
import Star from "../components/Star";
import RatingContainer from "../components/RatingContainer";

const ProductDetails = () => {
  const { slug } = useParams();
  const [data, setData] = useState([]);
  // no size selection in GreenLoop version
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const { auth, setAuth } = useAuth();
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await Axios.get(`/product/${slug}`);
        setData(response.data.data);
        console.log(response.data.data);
        setLoading(false);
      } catch (error) {
        toast.error(error?.response?.data?.message || "Something went wrong", {
          position: "bottom-right",
        });
        navigate("/404");
      }
    };
    fetchProduct();
  }, []);

  const [qty, setQty] = useState(1);
  const handleAddToCart = async () => {
    if (!auth) {
      toast.error("Login required");
      navigate("/login");
      return;
    }
    if (qty <= 0) return toast.error("Quantity must be at least 1");
    try {
      const token = localStorage.getItem("jwt");
      if (!token) {
        toast.error("Session expired. Please login again.");
        navigate("/login");
        return;
      }
      const response = await Axios.post(
        "/cart/add",
        { productId: data._id, qty, size: 0 }, // size kept for legacy API compatibility
        { headers: { Authorization: token } }
      );
      if (response.status === 200) {
        toast.success("Added to cart");
        // update auth cartSize locally
        setAuth({ ...auth, cartSize: (auth?.cartSize || 0) + qty });
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to add to cart");
    }
  };
  if (loading) return <TriangleLoader height="500px" />;
  return (
    <section className="product-bg">
      <div className="prod-images-cont">
        <div className="prod-image">
          <img src={data.image} alt="img" />
        </div>
        <div className="pRow">
          <img src={data.image} alt="img" />
          <img src={data.image} alt="img" />
          <img src={data.image} alt="img" />
        </div>
      </div>
      <div className="prod-details-cont">
        <h1 className="ptitle">
          {data.supplierName ? `${data.supplierName} ${data.name}` : data.name}
        </h1>
        <h3 className="pprize">
          ₹ {data.price} <span style={{ fontSize: "14px" }}>/ {data.unit}</span>
        </h3>
        <div className="pStar">
          <Star rating={data.ratingScore / data.ratings.length || 0} />
        </div>
        <div style={{ display: "flex", gap: "1rem", alignItems: "center", margin: "1rem 0" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <label htmlFor="qty" style={{ fontSize: "14px" }}>
              Qty
            </label>
            <input
              id="qty"
              type="number"
              min={1}
              value={qty}
              onChange={(e) => setQty(Number(e.target.value))}
              style={{ width: "80px", padding: "6px" }}
            />
            <span style={{ fontSize: "12px", color: "#555" }}>{data.unit}</span>
          </div>
          <button className="add-to-carts" onClick={handleAddToCart}>
            Add to Cart
          </button>
        </div>
        <h3 className="pDescTitle" style={{ marginTop: "1.5rem" }}>
          Material Details
        </h3>
        <p>{data.description}</p>
        <div className="pDescGrid">
          {data.materialType && (
            <p>
              <strong>Type:</strong> {data.materialType}
            </p>
          )}
          {data.sourceIndustry && (
            <p>
              <strong>Source Industry:</strong> {data.sourceIndustry}
            </p>
          )}
          {data.quantityAvailable !== undefined && (
            <p>
              <strong>Available:</strong> {data.quantityAvailable} {data.unit}
            </p>
          )}
          {data.minOrderQuantity !== undefined && (
            <p>
              <strong>Min Order:</strong> {data.minOrderQuantity} {data.unit}
            </p>
          )}
          {data.purityPercentage !== undefined && (
            <p>
              <strong>Purity:</strong> {data.purityPercentage}%
            </p>
          )}
          {data.moistureContent !== undefined && (
            <p>
              <strong>Moisture:</strong> {data.moistureContent}%
            </p>
          )}
          {data.calorificValue !== undefined && (
            <p>
              <strong>Calorific Value:</strong> {data.calorificValue} kcal/kg
            </p>
          )}
          {data.hazardClass && (
            <p>
              <strong>Hazard Class:</strong> {data.hazardClass}
            </p>
          )}
          {data.location && (
            <p>
              <strong>Location:</strong> {data.location}
            </p>
          )}
        </div>
        {data.handlingInstructions && (
          <div style={{ marginTop: "1rem" }}>
            <h3 className="pDescTitle">Handling / Safety</h3>
            <p>{data.handlingInstructions}</p>
          </div>
        )}
        {data.currentApplications && data.currentApplications.length > 0 && (
          <div style={{ marginTop: "1rem" }}>
            <h3 className="pDescTitle">Applications</h3>
            <ul>
              {data.currentApplications.map((a, i) => (
                <li key={i}>{a}</li>
              ))}
            </ul>
          </div>
        )}
        <RatingContainer ratings={data.ratings} />
      </div>
    </section>
  );
};
export default ProductDetails;
