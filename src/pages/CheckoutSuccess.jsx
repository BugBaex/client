import React from "react";
import { Link } from "react-router-dom";
import successImage from "../Images/success-transaction.gif";
const CheckoutSuccess = () => {
  return (
    <section className="Error-cont">
      <div className="Error-div-center">
        <div className="img">
          <img
            src={successImage}
            alt="payment-success"
          />
        </div>
        <p className="Error-p1">Yay! Your payment is successful</p>
        <p className="Error-p2">
          Thank you for using GreenLoop. Your material allocation has been
          confirmed. Our logistics or your arranged freight partner will follow
          up with fulfillment details. Together we just kept valuable resources
          in the loop.
        </p>
        <Link
          to="/"
          className="Error-back-to-homepage"
          style={{ background: "#05D159", color: "#E8F6EA" }}
        >
          Back to homepage
        </Link>
      </div>
    </section>
  );
};

export default CheckoutSuccess;
