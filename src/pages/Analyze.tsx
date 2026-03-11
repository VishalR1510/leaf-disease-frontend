import { useState } from "react";
import Navbar from "@/components/Navbar";
import ImageUploader from "@/components/ImageUploader";
import ResultPanel from "@/components/ResultPanel";
import { useToast } from "@/hooks/use-toast";

const API_BASE_URL = import.meta.env.VITE_API_URL || "https://leaf-disease-backend-8t8p.onrender.com";

export interface AnalysisResult {
  plant_name: string;
  is_leaf: boolean;
  is_diseased: boolean;
  disease_name: string;
  symptoms: string;
  disease_description: string;
  possible_causes: string;
  preventive_measures: string;
  treatment_suggestions: string;
}

const Analyze = () => {
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleAnalyze = async (file: File) => {
    setResult(null);
    setIsLoading(true);

    try {
      const formData = new FormData();
      formData.append("file", file);

      const response = await fetch(`${API_BASE_URL}/api/v1/analyze-leaf`, {
        method: "POST",
        body: formData,
      });

      const json = await response.json();

      if (json.success && json.data) {
        const data = json.data;
        const plantNotIdentified =
          !data.is_leaf ||
          !data.plant_name ||
          data.plant_name.toLowerCase() === "none" ||
          data.plant_name.toLowerCase() === "unknown";

        if (plantNotIdentified) {
          toast({
            variant: "destructive",
            title: "Not a Plant",
            description:
              "The uploaded image does not appear to be a plant. Please upload a valid leaf image.",
          });
        } else {
          setResult(data);
          toast({
            title: "Analysis Complete",
            description: `${data.plant_name}: ${data.disease_name}`,
          });
        }
      } else {
        const errorMsg = json.error?.message || "An unknown error occurred.";
        toast({
          variant: "destructive",
          title: json.error?.code || "Error",
          description: errorMsg,
        });
      }
    } catch (error) {
      console.error("API error:", error);
      toast({
        variant: "destructive",
        title: "Connection Error",
        description: "Could not connect to the analysis server. Make sure the backend is running.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Navbar />
      <main className="container mx-auto flex flex-1 flex-col gap-6 px-6 py-8 md:flex-row">
        <div className="flex-1">
          <ImageUploader onAnalyze={handleAnalyze} isLoading={isLoading} />
        </div>
        <div className="flex-1">
          <ResultPanel result={result} />
        </div>
      </main>
    </div>
  );
};

export default Analyze;
