import React, { useState } from "react";
import ProductForm from "../components/ProductForm";
import Axios from "../Axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const AddProducts = () => {
  const [data, setData] = useState({
    name: "",
    desc: "",
    sku: "", // optional now
    price: "",
    category: "",
    featured: "false",
    materialType: "",
    quantityAvailable: "",
    unit: "kg",
  });
  const [link, setLink] = useState(null);
  // removed size grid logic
  const navigate = useNavigate();

  const changeFields = () => {};

  const changeLink = (e) => {
    setLink(e);
  };

  const handleInputChange = (event) => {
    setData({ ...data, [event.target.id]: event.target.value });
  };

  const changeCategory = (e) => {
    setData({ ...data, category: e });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("jwtAdmin");
      if (!token) {
        return toast.error("Access denied.");
      }
      if (!data.name || !data.desc || !data.price || !data.category || !link) {
        return toast.error("Please fill required fields (name, description, price, category, image)");
      }
      const body = {
        ...data,
        image: link,
        price: Number(data.price),
        quantityAvailable: data.quantityAvailable === "" ? 0 : Number(data.quantityAvailable),
      };
      const response = await Axios.post(
        "/product/create",
        body,
        {
          headers: {
            Authorization: token,
          },
        }
      );
      console.log(response);
      if (response.data.success) {
        toast.success(response.data.message);
        navigate("/admin/products");
      }
    } catch (error) {
      toast.error(error?.response?.data?.message);
      console.log(error);
    }
  };

  return (
    <div className="orderMainContainer">
      <h1
        className="cHeader"
        style={{ textAlign: "left", marginBottom: "1rem" }}
      >
        Add Product
      </h1>
      <div className="dashOverview">
        <ProductForm
          link={link}
          changeLink={changeLink}
            data={data}
          handleInputChange={handleInputChange}
          name="Add Material"
          changeCategory={changeCategory}
          handleSubmit={handleSubmit}
          handleCancel={() => navigate("/admin/products")}
        />
      </div>
    </div>
  );
};

export default AddProducts;
