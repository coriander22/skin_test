import React, { useCallback, useState } from "react";
import { Upload, Camera, Image as ImageIcon } from "lucide-react";

interface ImageUploaderProps {
  onImageUpload: (file: File, preview: string) => void;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({ onImageUpload }) => {
  const [isDragActive, setIsDragActive] = useState(false);

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setIsDragActive(true);
    } else if (e.type === "dragleave") {
      setIsDragActive(false);
    }
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
      setIsDragActive(false);

      const files = e.dataTransfer.files;
      if (files && files[0]) {
        handleFile(files[0]);
      }
    },
    [onImageUpload]
  );

  const handleFile = (file: File) => {
    if (file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onImageUpload(file, reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files[0]) {
      handleFile(files[0]);
    }
  };

  return (
    <div className="w-full max-w-xl mx-auto">
      <label
        htmlFor="image-upload"
        className={`upload-zone flex flex-col items-center justify-center p-12 cursor-pointer ${
          isDragActive ? "upload-zone-active" : ""
        }`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mb-6 pulse-glow">
          <Upload className="w-10 h-10 text-primary" />
        </div>
        
        <h3 className="text-lg font-semibold text-foreground mb-2">
          点击或拖拽上传皮肤图片
        </h3>
        
        <p className="text-sm text-muted-foreground text-center max-w-sm">
          支持 JPG、PNG 格式，建议图片大小不超过 10MB
        </p>

        <input
          id="image-upload"
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleInputChange}
        />
      </label>

      {/* Photo Tips */}
      <div className="mt-6 p-4 bg-accent/50 rounded-xl">
        <div className="flex items-center gap-2 mb-3">
          <Camera className="w-4 h-4 text-accent-foreground" />
          <span className="text-sm font-medium text-accent-foreground">拍摄建议</span>
        </div>
        <p className="text-sm text-muted-foreground">
          请确保图片清晰且光线充足，以便获得最精准的分析。建议近距离拍摄皮肤病灶区域。
        </p>
      </div>

      {/* Example Images */}
      <div className="mt-6">
        <p className="text-sm text-muted-foreground mb-3 text-center">拍摄示例参考</p>
        <div className="flex justify-center gap-4">
          {[
            { label: "✓ 清晰近拍", valid: true },
            { label: "✓ 光线充足", valid: true },
            { label: "✗ 过于模糊", valid: false },
          ].map((example, i) => (
            <div key={i} className="text-center">
              <div
                className={`w-20 h-20 rounded-xl flex items-center justify-center ${
                  example.valid ? "bg-success/10" : "bg-destructive/10"
                }`}
              >
                <ImageIcon
                  className={`w-8 h-8 ${
                    example.valid ? "text-success" : "text-destructive"
                  }`}
                />
              </div>
              <p
                className={`text-xs mt-2 ${
                  example.valid ? "text-success" : "text-destructive"
                }`}
              >
                {example.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
