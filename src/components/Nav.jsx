import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../styles/style.css";

const Nav = () => {
  const [locationOpen, setLocationOpen] = useState(false);
  const [companyOpen, setCompanyOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="nav-container">
        {/* Logo */}
        <Link to="/" className="logo">
          <img src="/icons/logo.png" alt="Logo" className="logo-image" />
        </Link>

        {/* 導航選單 */}
        <ul className="nav-menu">
          <li className="nav-item">
            <Link to="/" className="nav-link">
              壓縮圖片
            </Link>
          </li>

          <li className="nav-item">
            <Link to="/remove-bg" className="nav-link">
              照片去背
            </Link>
          </li>

          <li className="nav-item">
            <Link to="/about" className="nav-link">
              關於我們
            </Link>
          </li>

          <li className="nav-item">
            <div
              className="nav-link"
              onClick={() => setCompanyOpen(!companyOpen)}
            >
              更多工具
              <svg
                className={`dropdown-arrow ${companyOpen ? "open" : ""}`}
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </div>
            <div className={`dropdown-menu ${companyOpen ? "open" : ""}`}>
              <Link to="/tools/resize" className="dropdown-item">
                調整大小
              </Link>
              <Link to="/tools/crop" className="dropdown-item">
                裁切圖片
              </Link>
              <Link to="/tools/filter" className="dropdown-item">
                濾鏡效果
              </Link>
            </div>
          </li>
        </ul>

        {/* 手機版選單按鈕 */}
        <button className="mobile-menu-btn">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>
      </div>
    </nav>
  );
};

export default Nav;
