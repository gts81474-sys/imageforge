import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "../styles/style.css";
import axios from "axios";

const CompressPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { file, previewUrl } = location.state || {};

  const [quality, setQuality] = useState(80);
  const [outputFormat, setOutputFormat] = useState("PNG");
  const [width, setWidth] = useState(1920);
  const [height, setHeight] = useState(1080);
  const [maintainAspectRatio, setMaintainAspectRatio] = useState(true);
  const [compressedUrl, setCompressedUrl] = useState("");
  const [compressing, setCompressing] = useState(false);
  const [compressionStats, setCompressionStats] = useState(null);

  // Cloudinary 設定
  const CLOUDINARY_CLOUD_NAME = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;
  const CLOUDINARY_UPLOAD_PRESET = import.meta.env
    .VITE_CLOUDINARY_UPLOAD_PRESET;
  const CLOUDINARY_API_KEY = import.meta.env.VITE_CLOUDINARY_API_KEY;

  // 如果沒有檔案，返回首頁
  useEffect(() => {
    if (!file) {
      navigate("/");
    }
  }, [file, navigate]);

  // 計算檔案資訊
  const getFileInfo = () => {
    if (!file) return {};

    const img = new Image();
    img.src = previewUrl;

    return {
      format: file.type.split("/")[1].toUpperCase(),
      dimensions: `${img.naturalWidth} × ${img.naturalHeight}`,
      size: (file.size / 1024).toFixed(2) + " KB",
    };
  };

  const handleReset = () => {
    navigate("/");
  };

  const handleCompress = async () => {
    if (!file) return;

    setCompressing(true);
    setCompressionStats(null);

    try {
      // 只上傳原始檔案，不加任何 transformation
      const formData = new FormData();
      formData.append("file", file);
      formData.append("upload_preset", CLOUDINARY_UPLOAD_PRESET);
      // 可選：如果你想固定資料夾
      // formData.append("folder", "compressed_images");

      const uploadUrl = `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/image/upload`;

      const response = await axios.post(uploadUrl, formData);

      const originalUrl = response.data.secure_url; // 原始上傳的 URL
      const publicId = response.data.public_id; // e.g. ImageForge/xxx

      // 建立 transformation 字串（和原本一樣）
      const transformations = [];

      if (quality < 100) {
        transformations.push(`q_${quality}`);
      } else {
        transformations.push("q_auto");
      }

      const format =
        outputFormat.toLowerCase() === "jpeg"
          ? "jpg"
          : outputFormat.toLowerCase();
      transformations.push(`f_${format}`);

      if (maintainAspectRatio) {
        transformations.push(`c_limit,w_${width},h_${height}`);
      } else {
        transformations.push(`c_fill,w_${width},h_${height}`);
      }

      const transformationStr = transformations.join(",");

      // 組合壓縮後的 delivery URL
      const compressedImageUrl = `https://res.cloudinary.com/${CLOUDINARY_CLOUD_NAME}/image/upload/${transformationStr}/${publicId}`;

      setCompressedUrl(compressedImageUrl);

      // 為了顯示統計資訊，我們需要額外 fetch 壓縮後的圖片大小
      // （因為 response.data 是原始檔案資訊）
      const headResponse = await fetch(compressedImageUrl, { method: "HEAD" });
      const compressedSize = parseInt(
        headResponse.headers.get("content-length") || "0"
      );

      const originalSize = file.size;
      const compressionRatio = (
        (1 - compressedSize / originalSize) *
        100
      ).toFixed(2);

      // 尺寸需要另外查（或用 Cloudinary API 查 metadata，这里簡化用原圖或預估）
      // 最準確方式：再加一個 fetch 拿 JSON metadata
      const infoResponse = await axios.get(
        `https://res.cloudinary.com/${CLOUDINARY_CLOUD_NAME}/image/upload/${transformationStr}/${publicId}.json`
      );
      const info = infoResponse.data;

      setCompressionStats({
        originalSize: (originalSize / 1024).toFixed(2) + " KB",
        compressedSize: (compressedSize / 1024).toFixed(2) + " KB",
        compressionRatio: compressionRatio + "%",
        width: info.width,
        height: info.height,
        format: info.format.toUpperCase(),
      });
    } catch (error) {
      // ... 錯誤處理不變
    } finally {
      setCompressing(false);
    }
  };

  const handleDownload = async () => {
    if (!compressedUrl) return;

    try {
      // 使用 fetch 下載圖片
      const response = await fetch(compressedUrl);
      const blob = await response.blob();

      // 建立下載連結
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `compressed_${Date.now()}.${outputFormat.toLowerCase()}`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error("下載失敗:", error);
      alert("下載失敗，請稍後再試");
    }
  };

  if (!file) return null;

  const fileInfo = getFileInfo();

  return (
    <div className="compress-container">
      <div className="compress-header">
        <h1>線上壓縮圖片神器</h1>
        <p>讓圖片變小,品質依舊 — 免費 & 安全</p>
      </div>

      <div className="compress-content">
        {/* 原始圖片區 */}
        <div className="compress-section">
          <div className="section-header">
            <h2>
              <svg
                className="section-icon"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
              原始圖片
            </h2>
            <button className="reset-btn" onClick={handleReset}>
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
                  d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                />
              </svg>
              重新選擇
            </button>
          </div>
          <div className="image-preview">
            <img src={previewUrl} alt="Original" />
          </div>
          <div className="image-info">
            <div className="info-item">
              <span className="info-label">檔案格式:</span>
              <span className="info-value">{fileInfo.format}</span>
            </div>
            <div className="info-item">
              <span className="info-label">尺寸:</span>
              <span className="info-value">{fileInfo.dimensions}</span>
            </div>
            <div className="info-item">
              <span className="info-label">檔案大小:</span>
              <span className="info-value">{fileInfo.size}</span>
            </div>
          </div>
        </div>

        {/* 壓縮設定區 */}
        <div className="compress-section settings-section">
          <div className="section-header">
            <h2>
              <svg
                className="section-icon"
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
              壓縮設定
            </h2>
          </div>

          <div className="settings-content">
            {/* Quality Slider */}
            <div className="setting-group">
              <label className="setting-label">品質: {quality}%</label>
              <div className="slider-container">
                <input
                  type="range"
                  min="10"
                  max="100"
                  value={quality}
                  onChange={(e) => setQuality(parseInt(e.target.value))}
                  className="quality-slider"
                />
                <div className="slider-labels">
                  <span>低 (10%)</span>
                  <span>高 (100%)</span>
                </div>
              </div>
              <p className="quality-hint">
                <svg
                  className="hint-icon"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                  />
                </svg>
                維持較高的品質會產生較大的檔案，但圖片看起來會更清晰
              </p>
            </div>

            {/* Output Format */}
            <div className="setting-group">
              <label className="setting-label">輸出格式</label>
              <div className="format-buttons">
                {["JPEG", "PNG", "WEBP"].map((format) => (
                  <button
                    key={format}
                    className={`format-btn ${
                      outputFormat === format ? "active" : ""
                    }`}
                    onClick={() => setOutputFormat(format)}
                  >
                    {format}
                  </button>
                ))}
              </div>
            </div>

            {/* Max Dimensions */}
            <div className="setting-group">
              <label className="setting-label">最大尺寸</label>
              <div className="dimension-inputs">
                <div className="dimension-input">
                  <label>寬度</label>
                  <input
                    type="number"
                    value={width}
                    onChange={(e) => setWidth(parseInt(e.target.value))}
                  />
                </div>
                <div className="dimension-input">
                  <label>高度</label>
                  <input
                    type="number"
                    value={height}
                    onChange={(e) => setHeight(parseInt(e.target.value))}
                  />
                </div>
              </div>
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  checked={maintainAspectRatio}
                  onChange={(e) => setMaintainAspectRatio(e.target.checked)}
                />
                維持長寬比
              </label>
            </div>

            {/* Compress Button */}
            <button
              className="compress-btn"
              onClick={handleCompress}
              disabled={compressing}
            >
              {compressing ? (
                <>
                  <div className="spinner"></div>
                  壓縮中...
                </>
              ) : (
                "壓縮圖片"
              )}
            </button>
          </div>
        </div>

        {/* 壓縮結果區 */}
        <div className="compress-section">
          <div className="section-header">
            <h2>
              <svg
                className="section-icon"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"
                />
              </svg>
              壓縮後
            </h2>
          </div>
          {compressedUrl ? (
            <>
              <div className="image-preview">
                <img src={compressedUrl} alt="Compressed" />
              </div>
              {compressionStats && (
                <div className="image-info">
                  <div className="info-item">
                    <span className="info-label">Format:</span>
                    <span className="info-value">
                      {compressionStats.format}
                    </span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">Dimensions:</span>
                    <span className="info-value">
                      {compressionStats.width} × {compressionStats.height}
                    </span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">File Size:</span>
                    <span className="info-value">
                      {compressionStats.compressedSize}
                    </span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">Saved:</span>
                    <span className="info-value" style={{ color: "#10b981" }}>
                      {compressionStats.compressionRatio}
                    </span>
                  </div>
                </div>
              )}
              <button className="download-btn" onClick={handleDownload}>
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
                    d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                  />
                </svg>
                下載圖片
              </button>
            </>
          ) : (
            <div className="empty-result">
              <svg
                className="empty-icon"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
              <p>壓縮後的圖片將顯示在這裡</p>
              <span>調整設定並點擊「壓縮圖片」</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CompressPage;
