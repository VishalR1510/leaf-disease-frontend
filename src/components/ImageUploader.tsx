import { useState, useRef, useCallback } from "react";
import { Upload, Image as ImageIcon, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ImageUploaderProps {
  onAnalyze: (file: File) => void;
  isLoading?: boolean;
}

const ImageUploader = ({ onAnalyze, isLoading = false }: ImageUploaderProps) => {
  const [preview, setPreview] = useState<string | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = (file: File) => {
    if (file && file.type.startsWith("image/")) {
      setSelectedFile(file);
      const reader = new FileReader();
      reader.onloadend = () => setPreview(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const onDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files[0]) handleFile(e.dataTransfer.files[0]);
  }, []);

  const handleAnalyzeClick = () => {
    if (selectedFile) {
      onAnalyze(selectedFile);
    }
  };

  return (
    <div className="flex h-full flex-col rounded-2xl border border-border bg-card p-4 shadow-card animate-fade-in sm:p-6">
      <h2 className="mb-4 text-base font-semibold text-foreground sm:text-lg">Upload Leaf Image</h2>

      <div
        onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={onDrop}
        className={`flex flex-1 flex-col items-center justify-center rounded-xl border-2 border-dashed transition-colors duration-200 ${
          isDragging ? "border-primary bg-primary/5" : "border-border bg-muted/40"
        } ${preview ? "p-2 sm:p-4" : "p-4 sm:p-8"}`}
      >
        {preview ? (
          <img
            src={preview}
            alt="Leaf preview"
            className="max-h-40 rounded-lg object-contain sm:max-h-64"
          />
        ) : (
          <div className="flex flex-col items-center gap-3 text-muted-foreground">
            <Upload className="h-10 w-10" />
            <p className="text-sm">Drag & drop your leaf image here</p>
            <p className="text-xs">or</p>
          </div>
        )}
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
      />

      <div className="mt-4 flex gap-3">
        <Button
          variant="outline"
          className="flex-1 rounded-full"
          onClick={() => inputRef.current?.click()}
          disabled={isLoading}
        >
          <ImageIcon className="mr-2 h-4 w-4" />
          Choose File
        </Button>
        <Button
          variant="nature"
          className="flex-1"
          disabled={!preview || isLoading}
          onClick={handleAnalyzeClick}
        >
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Analyzing...
            </>
          ) : (
            "Analyze Leaf"
          )}
        </Button>
      </div>
    </div>
  );
};

export default ImageUploader;
