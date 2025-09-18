import "../styles/cartlayout.css";
import CartItems from "../components/CartItems";
import { useCallback, useEffect, useState } from "react";
import Axios from "../Axios";
import useAuth from "../../hooks/useAuth";
import TriangleLoader from "../components/TriangleLoader";
import { toast } from "react-toastify";
import EmptyImage from "../Images/empty-cart.png";

const CartLayout = () => {
  const { auth, setAuth } = useAuth();
  const [data, setData] = useState();
  const [loading, setLoading] = useState(true);
  // Coupons deprecated in GreenLoop version

  const token = localStorage.getItem("jwt");
  const updateData = useCallback(async (e) => {
    setData(e);
  }, []);
  const deleteItem = async (id, qty) => {
    try {
      const response = await Axios.delete(`/cart/delete/${id}`, {
        headers: {
          Authorization: token,
        },
      });
      if (response.data.success === true) {
        toast.success("Product removed from cart successfully");
        setData(response.data.cart);
        setAuth({ ...auth, cartSize: auth.cartSize - qty });
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || "Something went wrong");
    }
  };

  const fetchData = async () => {
    try {
      const response = await Axios.get("/cart", {
        headers: {
          Authorization: token,
        },
      });
      console.log(response.data);
      setData(response.data);
      setLoading(false);
    } catch (error) {
      setLoading(false);
    }
  };
  const handleCheckout = async () => {
    try {
      const response = await Axios.post(
        "/payment/create-checkout-session",
        {},
        { headers: { Authorization: localStorage.getItem("jwt") } }
      );
      if (response.data.url) {
        window.location.href = response.data.url;
      } else {
        toast.error(response.data.message || "Unable to start checkout");
      }
    } catch (error) {
      toast.error(
        error?.response?.data?.message || "Checkout session creation failed"
      );
    }
  };
  useEffect(() => {
    if (localStorage.getItem("jwt") === null) {
      setLoading(false);
      return;
    }
    console.log("cart layout");
    fetchData();
  }, []);
  if (loading) return <TriangleLoader height="500px" />;
  // Derive subtotal defensively in case backend totalPrice drifted (maintenance fallback)
  const derivedSubtotal = (data?.items || []).reduce(
    (sum, item) => sum + (item?.productId?.price || 0) * item.qty,
    0
  );
  const taxAmount = derivedSubtotal * 0.12;
  const grandTotal = derivedSubtotal + taxAmount;
  return (
    <div className="cartMainContainer">
      <h1 className="cHeader">Material Order Cart</h1>
      <div className="cartContainer">
        <div className="cart-container-1">
          <table className="cart-table">
            <thead>
              <tr>
                <th style={{ textAlign: "left" }}>Product</th>
                <th className="cart-subheader">QUANTITY</th>
                <th className="cart-subheader">TOTAL PRICE</th>
              </tr>
            </thead>
            <tbody className="cart-table-tbody">
              {data &&
                data.items.map((item) => {
                  return (
                    <CartItems
                      key={item._id}
                      cartId={item._id}
                      data={item.productId}
                      qty={item.qty}
                      updateData={updateData}
                      deleteItem={() => deleteItem(item._id, item.qty)}
                    />
                  );
                })}
            </tbody>
          </table>
          {(!data || data.items.length <= 0) && (
            <div className="empty-cart">
              <img src={EmptyImage} alt="empty-cart" />
              <p>Looks like you haven't added any items to the cart yet.</p>
            </div>
          )}
        </div>
        <div className="cart-container-2">
          <div className="cartSummary">
            <h3 className="summaryHeader">Order Summary</h3>
            <div className="summaryInfo">
              <p>
                <span>Subtotal</span>
                <span>₹ {derivedSubtotal.toFixed(2)}</span>
              </p>
              <p>
                <span>Tax (12%)</span>
                <span>₹ {taxAmount.toFixed(2)}</span>
              </p>
              <p>
                <span>Shipping Charge</span>
                <span>Free</span>
              </p>
              <p className="cart-total">
                <span>Total</span>
                <span>₹ {grandTotal.toFixed(2)}</span>
              </p>
            </div>
            <button
              onClick={() => handleCheckout()}
              type="submit"
              className={
                !data || data?.items.length <= 0 || !auth
                  ? "checkout-btn disabled"
                  : "checkout-btn"
              }
              // className="checkout-btn"
              disabled={!data || data?.items.length <= 0 || !auth}
            >
              checkout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartLayout;
