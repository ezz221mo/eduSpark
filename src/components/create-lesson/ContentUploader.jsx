import React, { useRef, useState } from "react";
import styles from "../../assets/css/create-lesson.module.css"

export default function ContentUploader({ course, update }) {
  const fileInputRef = useRef(null);
  const coverInputRef = useRef(null);

  const [coverPreview, setCoverPreview] = useState(null);
  const [files, setFiles] = useState([]);

  // رفع صورة الغلاف
  const handleCoverImg = (file) => {
    if (!file) return;

    const url = URL.createObjectURL(file);
    setCoverPreview(url);

    update("coverImage", file);
  };

  // رفع الملفات
  const handleFiles = (selectedFiles) => {
    const newFiles = Array.from(selectedFiles);
    setFiles((prev) => [...prev, ...newFiles]);

    update("files", [...files, ...newFiles]);
  };

  // Drag & Drop
  const handleDrop = (e) => {
    e.preventDefault();
    const droppedFiles = Array.from(e.dataTransfer.files);

    handleFiles(droppedFiles);
  };

  return (
    <div className={styles["card"]}>
      <div className={styles["card-head"]}>
        <div className={styles["card-head-icon"]}>📁</div>
        <div>
          <h3>محتوى الكورس</h3>
          <p>صورة الغلاف، فيديو التعريف، والملفات</p>
        </div>
      </div>

      <div className={styles["card-body"]}>
        {/* Cover Image */}
        <div className={styles["section-divider"]}>
          <span>صورة الغلاف</span>
        </div>

        <div
          className={styles["upload-zone"]}
          onDragOver={(e) => e.preventDefault()}
          onDrop={handleDrop}
        >
          <div className={styles["upload-icon"]}>🖼️</div>
          <h4>اسحب صورة الغلاف هنا</h4>
          <p>JPG, PNG, WEBP — يُفضّل 1280×720px</p>

          <button
            type="button"
            className={styles["upload-btn-label"]}
            onClick={() => coverInputRef.current.click()}
          >
            اختر صورة
          </button>

          <input
            ref={coverInputRef}
            type="file"
            accept="image/*"
            hidden
            onChange={(e) => handleCoverImg(e.target.files[0])}
          />
        </div>

        {coverPreview && (
          <div style={{ marginTop: 10 }}>
            <img
              src={coverPreview}
              alt="cover"
              style={{
                width: "100%",
                maxHeight: 200,
                objectFit: "cover",
                borderRadius: 12,
                border: "1px solid var(--border)",
              }}
            />
          </div>
        )}

        {/* Video */}
        <div className={styles["section-divider"]} style={{ marginTop: 18 }}>
          <span>فيديو تعريفي</span>
        </div>

        <div className={styles["field"]}>
          <label>رابط فيديو YouTube / Vimeo</label>
          <input
            type="url"
            placeholder="https://youtube.com/watch?v=..."
            onChange={(e) => update("previewVideoUrl", e.target.value)}
          />
        </div>

        {/* Files */}
        <div className={styles["section-divider"]}>
          <span>ملفات ومواد الكورس</span>
        </div>

        <div
          className={styles["upload-zone"]}
          onDragOver={(e) => e.preventDefault()}
          onDrop={handleDrop}
        >
          <div className={styles["upload-icon"]}>📂</div>
          <h4>اسحب الملفات هنا</h4>
          <p>PDF, PPT, DOCX, MP4, ZIP</p>

          <button
            type="button"
            className={styles["upload-btn-label"]}
            onClick={() => fileInputRef.current.click()}
          >
            تصفح الملفات
          </button>

          <input
            ref={fileInputRef}
            type="file"
            multiple
            hidden
            onChange={(e) => handleFiles(e.target.files)}
          />
        </div>

        <div className={styles["file-list"]}>
          {files.map((file, index) => (
            <div key={index} className={styles["file-item"]}>
              📄 {file.name}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}