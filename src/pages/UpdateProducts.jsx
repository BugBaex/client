import React, { useEffect, useState } from "react";
import ProductForm from "../components/ProductForm";
import Axios from "../Axios";
import { toast } from "react-toastify";
import { useNavigate, useParams } from "react-router-dom";
import TriangleLoader from "../components/TriangleLoader";

const UpdateProducts = () => {
  const { slug } = useParams();
  const [data, setData] = useState({
    name: "",
    desc: "",
    sku: "",
    price: "",
    category: "",
    featured: "false",
    materialType: "",
    quantityAvailable: "",
    unit: "kg",
  });
  const [link, setLink] = useState(null);
  // legacy size grid removed
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await Axios.get(`/product/${slug}`);
        const p = response.data.data;
        setLink(p.image);
        setData((prev) => ({
          ...prev,
          name: p.name,
          desc: p.description,
          sku: p.sku,
          price: p.price,
          category: p.category,
          featured: p.isFeatured ? "true" : "false",
          materialType: p.materialType || "",
          quantityAvailable: p.quantityAvailable ?? 0,
          unit: p.unit || "kg",
        }));
        setLoading(false);
      } catch (error) {
        toast.error(error?.response?.data?.message || "Something went wrong", {
          position: "bottom-right",
        });
        navigate("/admin/products");
      }
    };
    fetchProduct();
  }, []);

  const changeFields = () => {};

  const changeLink = (e) => {
    setLink(e);
  };
  const changeCategory = (e) => {
    setData({ ...data, category: e });
  };
  const handleInputChange = (event) => {
    setData({ ...data, [event.target.id]: event.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("jwtAdmin");
      if (!token) {
        return toast.error("Access denied.");
      }
      if (!data.name || !data.desc || !data.price || !data.category || !link) {
        return toast.error("Please fill required fields.");
      }
      const body = {
        ...data,
        image: link,
        price: Number(data.price),
        quantityAvailable:
          data.quantityAvailable === "" ? 0 : Number(data.quantityAvailable),
      };
      const response = await Axios.put(
        `/product/update/${slug}`,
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
  if (loading) return <TriangleLoader height="500px" />;
  return (
    <div className="orderMainContainer">
      <h1
        className="cHeader"
        style={{ textAlign: "left", marginBottom: "1rem" }}
      >
        Update Product
      </h1>
      <div className="dashOverview">
        <ProductForm
          link={link}
          changeLink={changeLink}
          data={data}
          handleInputChange={handleInputChange}
          name="Update Material"
          changeCategory={changeCategory}
          handleSubmit={handleSubmit}
          handleCancel={() => navigate("/admin/products")}
        />
      </div>
    </div>
  );
};

export default UpdateProducts;
