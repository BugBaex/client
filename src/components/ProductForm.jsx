import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import Axios from "../Axios";
import MultiSelectBox from "./MultiSelectBox";

const ProductForm = ({
  data,
  handleInputChange,
  link,
  changeLink,
  name,
  handleSubmit,
  handleCancel,
  changeCategory,
}) => {
  const handleFileChange = async (event) => {
    const file = event.target.files[0];
    if (!file) return;
    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("upload_preset", "shoekart");

      const cloudinaryResponse = await axios.post(
        "https://api.cloudinary.com/v1_1/deohymauz/image/upload",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      changeLink(cloudinaryResponse.data.secure_url);
      toast.success("Image uploaded successfully");
    } catch (error) {
      console.error("Image upload failed:", error);
      toast.error("Image upload failed");
    }
  };

  const [options, setOptions] = useState([]);

  useEffect(() => {
    const fetchOptions = async () => {
      try {
        const res = await Axios.get("product/options");
        console.log(res.data);
        setOptions({ ...res.data });
        // setOptions(res.data.brandOptions);
      } catch (error) {
        console.log(error);
      }
    };
    fetchOptions();
  }, []);

  const units = ["kg", "ton", "m3", "liters", "barrels", "pieces"];
  const hazardClasses = ["Non-Hazardous", "Regulated", "Hazardous"];
  return (
    <form className="order-table">
      <div className="dash-input-1">
        <div style={{ width: "100%" }}>
          <div className="form-group">
            <label htmlFor="name">Material Name</label>
            <input
              type="text"
              className="form-control"
              id="name"
              placeholder="Enter material name"
              value={data.name}
              onChange={handleInputChange}
            />
          </div>
          <div className="form-group">
            <label htmlFor="desc">Description / Material Notes</label>
            <textarea
              rows={4}
              id="desc"
              className="form-control"
              placeholder="Provide composition, condition, form, contamination notes"
              value={data.desc}
              onChange={handleInputChange}
            />
          </div>
          <div className="form-group">
            <label htmlFor="sku">Internal Reference (SKU)</label>
            <input
              type="text"
              className="form-control"
              id="sku"
              value={data.sku}
              onChange={handleInputChange}
              placeholder="REF-001"
            />
          </div>
          <div className="form-group">
            <label htmlFor="price">Price (per unit)</label>
            <input
              type="number"
              className="form-control"
              id="price"
              value={data.price}
              onChange={handleInputChange}
              min={0}
              placeholder="Enter price per unit"
            />
          </div>
        </div>
        <div className="admin-upload">
          <label htmlFor="dropzone-file">
            <div>
              {link ? (
                <img src={link} alt="Preview" />
              ) : (
                <>
                  <svg
                    aria-hidden="true"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 20 16"
                  >
                    <path
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M13 13h3a3 3 0 0 0 0-6h-.025A5.56 5.56 0 0 0 16 6.5 5.5 5.5 0 0 0 5.207 5.021C5.137 5.017 5.071 5 5 5a4 4 0 0 0 0 8h2.167M10 15V6m0 0L8 8m2-2 2 2"
                    />
                  </svg>
                  <p>Click to upload or drag and drop</p>
                </>
              )}
            </div>
            <input
              id="dropzone-file"
              type="file"
              style={{ display: "none" }}
              onChange={handleFileChange}
            />
          </label>
        </div>
      </div>

      <div className="dash-input-2">
        <div className="form-group">
          <label htmlFor="materialType">Material Type (optional)</label>
          <input
            type="text"
            className="form-control"
            id="materialType"
            value={data.materialType}
            onChange={handleInputChange}
            placeholder="e.g., Fly Ash"
          />
        </div>
        <div className="form-group">
          <label htmlFor="featured">Featured</label>
          <select
            className="form-control"
            id="featured"
            value={data.featured}
            onChange={handleInputChange}
          >
            <option value="false">false</option>
            <option value="true">true</option>
          </select>
        </div>
        <div className="form-group">
          <label htmlFor="quantityAvailable">Available Quantity</label>
          <input
            type="number"
            className="form-control"
            id="quantityAvailable"
            value={data.quantityAvailable}
            onChange={handleInputChange}
            min={0}
            placeholder="Enter available inventory"
          />
        </div>
        <div className="form-group">
          <label htmlFor="unit">Unit</label>
          <select
            className="form-control"
            id="unit"
            value={data.unit}
            onChange={handleInputChange}
          >
            {units.map((u) => (
              <option key={u} value={u}>
                {u}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="category">Material Category</label>
        <MultiSelectBox
          customWidth={true}
          multiple={true}
          options={
            options.categoryOptions
              ? options.categoryOptions.map((category) => ({
                  value: category,
                  label: category,
                }))
              : []
          }
          value={data.category === "" ? [] : data.category.split(",")}
          onChange={(e) => changeCategory(e.join(","))}
        />
      </div>

      {/* Minimal mode: advanced specification fields hidden for now. */}

      <div className="dash-input-4">
        <button type="button" onClick={handleCancel}>
          Cancel
        </button>
        <button type="submit" onClick={handleSubmit} className="btn btn-primary">
          {name}
        </button>
      </div>
    </form>
  );
};

export default ProductForm;
