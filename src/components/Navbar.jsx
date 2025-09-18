import { NavLink, Link, useNavigate } from "react-router-dom";
import "../styles/navbar.css";
import { FiSearch, FiMenu } from "react-icons/fi";
import { FaShoppingCart, FaLeaf, FaInfoCircle } from "react-icons/fa";
import { MdContactSupport } from "react-icons/md";
import { CgProfile, CgClose } from "react-icons/cg";
import { BiLogIn } from "react-icons/bi";
import React, { useState, useRef, useEffect } from "react";
import useAuth from "../../hooks/useAuth";
import { useTranslation } from "react-i18next";

const Navbar = () => {
  const navigate = useNavigate();
  const { auth, setAuth } = useAuth();
  const { t, i18n } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const langRef = useRef(null);

  useEffect(() => {
    const onDocClick = (e) => {
      if (langRef.current && !langRef.current.contains(e.target)) setLangOpen(false);
    };
    document.addEventListener("click", onDocClick);
    return () => document.removeEventListener("click", onDocClick);
  }, []);

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
    localStorage.setItem("lang", lng);
    setLangOpen(false);
  };

  return (
    <div className="navigation-bar" role="navigation" aria-label="Main Navigation">
      <div
        className="btnMenu"
        onClick={() => {
          setIsOpen(!isOpen);
        }}
      >
        <FiMenu />
      </div>
      <span className="logo">
        <Link to="/" aria-label="GreenLoop Home">
          <FaLeaf style={{ color: "var(--primary)", marginRight: 6 }} />
          GREENLOOP
        </Link>
      </span>
      <div className={isOpen ? "nav-links-md" : "nav-links"}>
        <div
          className="closeBtn"
          onClick={() => {
            setIsOpen(!isOpen);
          }}
        >
          <CgClose />
        </div>
        <NavLink
          to="/"
          className="nav-link"
          onClick={() => {
            setIsOpen(!isOpen);
          }}
        >
          {t("nav.home")}
        </NavLink>
        <NavLink
          to="/products"
          className="nav-link"
          onClick={() => {
            setIsOpen(!isOpen);
          }}
        >
          {t("nav.products")}
        </NavLink>
        <NavLink
          to="/products"
          className="nav-link"
          onClick={() => {
            setIsOpen(!isOpen);
          }}
        >
          Marketplace
        </NavLink>
        <NavLink
          to="/about"
          className="nav-link"
          onClick={() => {
            setIsOpen(!isOpen);
          }}
        >
          <FaInfoCircle style={{ verticalAlign: "middle", marginRight: 4 }} />
          {t("nav.about")}
        </NavLink>
        <NavLink
          to="/contact"
          className="nav-link"
          onClick={() => {
            setIsOpen(!isOpen);
          }}
        >
          <MdContactSupport style={{ verticalAlign: "middle", marginRight: 4 }} />
          {t("nav.contact")}
        </NavLink>
      </div>
      <div className="nav-button">
        <div className="nav-btn">
          <div className="btnIcon">
            <Link to="/products" style={{ color: "#1a1a1a" }}>
              <FiSearch />
            </Link>
          </div>
          <div className="btnIcon">
            <Link to="/cart" style={{ color: "#1a1a1a" }}>
              <FaShoppingCart />
              <div className="navAmount">{auth?.cartSize || 0}</div>
            </Link>
          </div>
          <div className="btnIcon">
            {auth ? (
              <>
                <CgProfile />
                <ul className="dropdown">
                  <li>
                    <Link to="/orders">Orders</Link>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => {
                        localStorage.removeItem("jwt");
                        setAuth(null);
                        navigate("/");
                      }}
                    >
                      Logout
                    </button>
                  </li>
                </ul>
              </>
            ) : (
              <Link to="/login" style={{ color: "#1a1a1a", fontSize: "30px" }}>
                <BiLogIn />
              </Link>
            )}
          </div>
        </div>
        <div className="lang-selector" ref={langRef}>
          <button
            type="button"
            className="lang-button"
            onClick={() => setLangOpen((s) => !s)}
            aria-haspopup="menu"
            aria-expanded={langOpen}
          >
            {(i18n.language || "en").toUpperCase()}
            <span className="chev">▾</span>
          </button>

          {langOpen && (
            <ul className="lang-menu" role="menu">
              <li role="menuitem" onClick={() => changeLanguage("en")}>
                <span className="code">EN</span>
                <span className="name">English</span>
              </li>
              <li role="menuitem" onClick={() => changeLanguage("ta")}>
                <span className="code">TA</span>
                <span className="name">தமிழ்</span>
              </li>
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;