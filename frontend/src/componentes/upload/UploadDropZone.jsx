import React from "react";
import { UploadCloud, FileText } from "lucide-react";

export default function UploadDropZone({
  file,
  isDragging,
  handleDragOver,
  handleDragLeave,
  handleDrop,
  setFile,
}) {

  const handleFileChange = (e) => {
    const selectedFile = e.target.files?.[0];

    if (!selectedFile) return;

    if (selectedFile.type !== "application/pdf") {
      return;
    }

    setFile(selectedFile);
  };

  return (
    <div
      className={`drop-zone ${isDragging ? "dragging" : ""}`}
      onClick={() =>
        document.getElementById("file-upload")?.click()
      }
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >

      <input
        id="file-upload"
        hidden
        type="file"
        accept="application/pdf"
        onChange={handleFileChange}
      />

      {!file ? (
        <>
          <div className="upload-icon">
            <UploadCloud size={42} />
          </div>

          <h3>Drag & Drop your PDF</h3>

          <p>or click to browse your files</p>

          <small>
            Supports PDF • Max 250 MB
          </small>
        </>
      ) : (
        <>
          <div className="upload-icon success">
            <FileText size={42} />
          </div>

          <h3>{file.name}</h3>

          <p>
            Ready to generate flashcards
          </p>
        </>
      )}

    </div>
  );
}