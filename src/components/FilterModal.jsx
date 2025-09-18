import { useEffect, useRef } from "react";
import MultiSelectBox from "./MultiSelectBox";
const FilterModal = ({
  onClose,
  filters,
  changeFilter,
  FilterOptions,
  requestData,
}) => {
  const modelRef = useRef();
  const debounceRef = useRef();

  // provide safe defaults to avoid crashes when props are undefined
  const safeFilterOptions = FilterOptions || {
      colors: [],
      brands: [],
      category: [],
    },
    safeFilters = filters || {
      sortBy: "",
      size: [],
      color: [],
      brand: [],
      category: "",
      price: { minPrice: 0, maxPrice: Infinity },
    };

  // normalize values coming from MultiSelectBox (it may return objects or primitive values)
  const getValue = (e, multiple) => {
    if (multiple) {
      if (!e) return [];
      return e.map((item) =>
        item && typeof item === "object" ? item.value ?? item : item
      );
    }
    if (e && typeof e === "object") return e.value ?? "";
    return e ?? "";
  };

  const closeModal = (e) => {
    if (modelRef.current === e.target) {
      // cancel pending auto-apply when closing without applying
      clearTimeout(debounceRef.current);
      onClose();
    }
  };

  // close on Escape
  useEffect(() => {
    const onKey = (ev) => {
      if (ev.key === "Escape") {
        clearTimeout(debounceRef.current);
        onClose();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      clearTimeout(debounceRef.current);
    };
  }, [onClose]);

  // schedule a debounced requestData call after changes
  const scheduleRequest = () => {
    if (typeof requestData !== "function") return;
    clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      requestData();
      debounceRef.current = null;
    }, 500);
  };

  const sortOptions = [
    { value: "createdAt_desc", label: "Latest First" },
    { value: "createdAt_asc", label: "Oldest First" },
    { value: "price_asc", label: "Low to High Price" },
    { value: "price_desc", label: "High to Low Price" },
  ];
  const sizes = [];
  for (let i = 3; i <= 14; i++) {
    sizes.push({ value: i, label: i });
  }
  return (
    <div ref={modelRef} onClick={closeModal} className="modal">
      <div className="modal-container" onClick={(e) => e.stopPropagation()}>
        <div className="modal-div">
          <h4>Sort By</h4>
          <div className="select-main-box">
            <MultiSelectBox
              multiple={false}
              options={sortOptions}
              value={safeFilters.sortBy}
              onChange={(e) => {
                changeFilter({ sortBy: getValue(e, false) });
                scheduleRequest();
              }}
            />
          </div>
        </div>
        <div className="modal-div">
          <h4>
            Size
            <br /> (quantity)
          </h4>
          <div className="select-main-box">
            <MultiSelectBox
              multiple={true}
              options={sizes}
              value={safeFilters.size}
              onChange={(e) => {
                changeFilter({ size: getValue(e, true) });
                scheduleRequest();
              }}
            />
          </div>
        </div>
        <div className="modal-div">
          <h4>Material</h4>
          <div className="select-main-box">
            <MultiSelectBox
              multiple={true}
              options={safeFilterOptions.colors.map((color) => ({
                value: color,
                label: color,
              }))}
              value={safeFilters.color}
              onChange={(e) => {
                changeFilter({ color: getValue(e, true) });
                scheduleRequest();
              }}
            />
          </div>
        </div>
        <div className="modal-div">
          <h4>Wastage Type</h4>
          <div className="select-main-box">
            <MultiSelectBox
              multiple={true}
              options={safeFilterOptions.brands.map((brand) => ({
                value: brand,
                label: brand,
              }))}
              value={safeFilters.brand}
              onChange={(e) => {
                changeFilter({ brand: getValue(e, true) });
                scheduleRequest();
              }}
            />
          </div>
        </div>
        <div className="modal-div">
          <h4>Category</h4>
          <div className="select-main-box">
            <MultiSelectBox
              multiple={true}
              options={safeFilterOptions.category.map((item) => ({
                value: item,
                label: item,
              }))}
              value={
                safeFilters.category === "" || safeFilters.category == null
                  ? []
                  : typeof safeFilters.category === "string"
                  ? safeFilters.category.split(",")
                  : safeFilters.category
              }
              onChange={(e) => {
                changeFilter({ category: getValue(e, true).join(",") });
                scheduleRequest();
              }}
            />
          </div>
        </div>
        <div className="modal-div price-div-title">
          <h4 className="price-div-title">Price Range</h4>
        </div>
        <div className="modal-div price-div">
          <div className="price-field">
            <span>Min</span>
            <input
              type="number"
              value={safeFilters.price.minPrice}
              className="price-input"
              placeholder="0"
              min={0}
              onChange={(e) => {
                changeFilter({
                  price: {
                    ...safeFilters.price,
                    minPrice: e.target.value === "" ? 0 : Number(e.target.value),
                  },
                });
                scheduleRequest();
              }}
            />
          </div>
          <div className="separator">-</div>
          <div className="price-field">
            <span>Max</span>
            <input
              type="number"
              value={
                safeFilters.price.maxPrice === Infinity
                  ? ""
                  : safeFilters.price.maxPrice
              }
              className="price-input"
              placeholder="Infinity"
              min={0}
              onChange={(e) => {
                changeFilter({
                  price: {
                    ...safeFilters.price,
                    maxPrice: e.target.value === "" ? Infinity : Number(e.target.value),
                  },
                });
                scheduleRequest();
              }}
            />
          </div>
        </div>
        <div className="modal-div ">
          <div className="filter-modal-btn">
            <button
              className="btn-filter "
              onClick={() => {
                clearTimeout(debounceRef.current);
                onClose();
              }}
            >
              Close
            </button>
            <button
              className="btn-filter"
              onClick={() => {
                clearTimeout(debounceRef.current);
                if (typeof requestData === "function") requestData();
                onClose();
              }}
            >
              Apply
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FilterModal;
