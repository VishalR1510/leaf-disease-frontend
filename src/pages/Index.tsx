import { useState } from "react";
import Navbar from "@/components/Navbar";
import ImageUploader from "@/components/ImageUploader";
import ResultPanel from "@/components/ResultPanel";

const DUMMY_RESULT = {
  disease: "Tomato Leaf Blight",
  confidence: 92,
  description:
    "Early blight is a common fungal disease caused by Alternaria solani. It typically appears as dark, concentric rings on older leaves.",
  treatment:
    "Apply copper-based fungicide every 7–10 days. Remove affected leaves and ensure proper spacing for airflow.",
};

const Index = () => {
  const [result, setResult] = useState<typeof DUMMY_RESULT | null>(null);

  const handleAnalyze = () => {
    // Simulate API delay
    setResult(null);
    setTimeout(() => setResult(DUMMY_RESULT), 800);
  };

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Navbar />
      <main className="container mx-auto flex flex-1 gap-6 px-6 py-8">
        <div className="flex-1">
          <ImageUploader onAnalyze={handleAnalyze} />
        </div>
        <div className="flex-1">
          <ResultPanel result={result} />
        </div>
      </main>
    </div>
  );
};

export default Index;
