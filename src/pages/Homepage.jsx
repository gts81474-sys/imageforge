import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; // 加入這行
import "../styles/style.css";

const Homepage = () => {
  const navigate = useNavigate(); // 加入這行
  const [isDragging, setIsDragging] = useState(false);

  // 處理拖拉進入
  const handleDragEnter = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  // 處理拖拉離開
  const handleDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  // 處理拖拉經過
  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
  };

  // 處理放下檔案
  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      handleFile(files[0]);
    }
  };

  // 處理點擊選擇檔案
  const handleFileSelect = (e) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      handleFile(files[0]);
    }
  };

  // 統一處理檔案（加入自動跳轉）
  const handleFile = (file) => {
    // 檢查檔案大小（50MB）
    if (file.size > 50 * 1024 * 1024) {
      alert("檔案大小不能超過 50MB");
      return;
    }

    // 檢查檔案類型
    const validTypes = ["image/jpeg", "image/png", "image/webp"];
    if (!validTypes.includes(file.type)) {
      alert("只支援 JPEG, PNG, WebP 格式");
      return;
    }

    // 建立預覽
    const reader = new FileReader();
    reader.onload = (e) => {
      const previewUrl = e.target.result;

      // 自動跳轉到壓縮頁面，並傳遞檔案資訊
      navigate("/compress", {
        state: {
          file: file,
          previewUrl: previewUrl,
        },
      });
    };
    reader.readAsDataURL(file);
  };

  return (
    <>
      <div className="homepage-container">
        {/* 上傳區域 */}
        <div className="homepage-upload-section">
          <div
            className={`homepage-upload-area ${isDragging ? "dragging" : ""}`}
            onDragEnter={handleDragEnter}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
          >
            <input
              type="file"
              id="file-upload"
              accept="image/jpeg,image/png,image/webp"
              onChange={handleFileSelect}
            />
            <label htmlFor="file-upload">
              <div className="homepage-upload-icon">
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
                    d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                  />
                </svg>
              </div>
              <div className="homepage-upload-title">選擇要壓縮的圖片</div>
              <div className="homepage-upload-description">
                拖曳圖片到此處，或點擊瀏覽檔案
              </div>
              <div className="homepage-upload-hint">
                支援 JPEG、PNG、WebP • 最大檔案大小：50MB
              </div>
            </label>
          </div>
        </div>

        {/* 功能特點區域 */}
        <div className="homepage-features-section">
          <div className="homepage-section-title">
            <h2>為什麼選擇我們？</h2>
            <p>快速、安全、功能完整的圖片處理工具</p>
          </div>

          <div className="homepage-features-grid">
            {/* 卡片 1 */}
            <div className="homepage-feature-card">
              <div className="homepage-icon-container blue">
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
                    d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4"
                  />
                </svg>
              </div>
              <h3>照片輕量化</h3>
              <p>強大的演算法在保持圖片品質同時減小文件大小</p>
            </div>

            {/* 卡片 2 */}
            <div className="homepage-feature-card">
              <div className="homepage-icon-container green">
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
                    d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
              </div>
              <h3>完全掌控</h3>
              <p>調整品質、改變尺寸，並在格式之間轉換</p>
            </div>

            {/* 卡片 3 */}
            <div className="homepage-feature-card">
              <div className="homepage-icon-container purple">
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
                    d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                  />
                </svg>
              </div>
              <h3>100% 安全</h3>
              <p>所有處理均在瀏覽器中進行。不會上傳到伺服器。</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Homepage;
