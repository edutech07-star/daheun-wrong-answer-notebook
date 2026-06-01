"use client";

import { useCallback, useState } from "react";

interface ImageUploaderProps {
  onImageSelect: (file: File, base64: string) => void;
  imagePreview: string | null;
}

/** 드래그앤드롭 이미지 업로드 (하늘색 톤) */
export default function ImageUploader({ onImageSelect, imagePreview }: ImageUploaderProps) {
  const [isDragging, setIsDragging] = useState(false);

  const processFile = useCallback((file: File) => {
    if (!file.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      const base64 = (e.target?.result as string).split(",")[1];
      onImageSelect(file, base64);
    };
    reader.readAsDataURL(file);
  }, [onImageSelect]);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) processFile(file);
  }, [processFile]);

  const handleFileInput = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) processFile(file);
  }, [processFile]);

  return (
    <div
      onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={handleDrop}
      className={`relative border-4 border-dashed rounded-3xl transition-all duration-200 cursor-pointer
        ${isDragging ? "border-[#1f6fb5] bg-[#e0f2ff] scale-[1.02]" : "border-[#7cc6f5] bg-[#f0faff]"}
      `}
      style={{ minHeight: "220px" }}
    >
      <input
        type="file"
        accept="image/*"
        onChange={handleFileInput}
        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
      />
      {imagePreview ? (
        <div className="flex flex-col items-center justify-center p-4 gap-3">
          <img
            src={`data:image/jpeg;base64,${imagePreview}`}
            alt="업로드된 문제"
            className="max-h-64 rounded-2xl shadow-md object-contain border-2 border-white"
          />
          <p className="text-sm text-[#1f6fb5] font-bold">🐳 클릭하여 다른 이미지로 교체</p>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center h-full gap-3 py-12">
          <div className="text-6xl animate-float">📷</div>
          <p className="text-[#0f4a8a] font-bold text-lg">문제 사진을 드래그하거나 클릭해 업로드</p>
          <p className="text-[#1f6fb5] text-sm">JPG · PNG · GIF 지원</p>
        </div>
      )}
    </div>
  );
}
