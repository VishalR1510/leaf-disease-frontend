import {
  ShieldCheck,
  AlertTriangle,
  Pill,
  Download,
  Leaf,
  Bug,
  Shield,
  Sprout,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import jsPDF from "jspdf";
import type { AnalysisResult } from "@/pages/Analyze";

interface ResultPanelProps {
  result: AnalysisResult | null;
}

const ResultPanel = ({ result }: ResultPanelProps) => {
  const handleDownload = () => {
    if (!result) return;
    const doc = new jsPDF();
    doc.setFontSize(20);
    doc.setTextColor(34, 120, 74);
    doc.text("LeafGuard AI - Detection Report", 20, 25);
    doc.setDrawColor(34, 120, 74);
    doc.line(20, 30, 190, 30);
    doc.setFontSize(12);
    doc.setTextColor(40, 40, 40);
    let y = 45;

    const addSection = (label: string, value: string) => {
      doc.setFont("helvetica", "bold");
      doc.text(label, 20, y);
      doc.setFont("helvetica", "normal");
      const lines = doc.splitTextToSize(value, 105);
      doc.text(lines, 80, y);
      y += lines.length * 7 + 5;
    };

    addSection("Plant:", result.plant_name);
    addSection("Disease:", result.is_diseased ? result.disease_name : "Healthy");
    addSection("Symptoms:", result.symptoms || "None");
    addSection("Description:", result.disease_description || "N/A");
    addSection("Causes:", result.possible_causes || "N/A");
    addSection("Prevention:", result.preventive_measures || "N/A");
    addSection("Treatment:", result.treatment_suggestions || "N/A");

    doc.save("leafguard-report.pdf");
  };

  return (
    <div
      className="flex flex-col rounded-2xl border border-border bg-card p-4 shadow-card animate-fade-in sm:p-6 md:h-full"
      style={{ animationDelay: "0.1s", opacity: 0 }}
    >
      <h2 className="mb-4 text-base font-semibold text-foreground sm:text-lg">Detection Result</h2>

      {result ? (
        <div className="flex flex-1 flex-col gap-4 overflow-y-auto">
          {/* Plant Name */}
          <div className="flex items-start gap-3 rounded-xl bg-primary/8 p-4">
            <Sprout className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
            <div>
              <p className="text-xs font-medium text-muted-foreground">Plant Identified</p>
              <p className="text-base font-semibold text-foreground">{result.plant_name}</p>
            </div>
          </div>

          {/* Disease Status */}
          <div
            className={`flex items-start gap-3 rounded-xl p-4 ${
              result.is_diseased ? "bg-destructive/8" : "bg-green-500/10"
            }`}
          >
            {result.is_diseased ? (
              <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-destructive" />
            ) : (
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-green-600" />
            )}
            <div>
              <p className="text-xs font-medium text-muted-foreground">
                {result.is_diseased ? "Disease Detected" : "Leaf Status"}
              </p>
              <p className="text-base font-semibold text-foreground">
                {result.is_diseased ? result.disease_name : "Healthy ✅"}
              </p>
            </div>
          </div>

          {/* Confidence Score */}


          {/* Symptoms */}
          {result.symptoms && (
            <div className="flex items-start gap-3 rounded-xl bg-secondary p-4">
              <Bug className="mt-0.5 h-5 w-5 shrink-0 text-orange-500" />
              <div>
                <p className="text-xs font-medium text-muted-foreground">Symptoms</p>
                <p className="text-sm text-foreground">{result.symptoms}</p>
              </div>
            </div>
          )}

          {/* Description */}
          {result.disease_description && (
            <div className="flex items-start gap-3 rounded-xl bg-secondary p-4">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
              <div>
                <p className="text-xs font-medium text-muted-foreground">Description</p>
                <p className="text-sm text-foreground">{result.disease_description}</p>
              </div>
            </div>
          )}

          {/* Possible Causes */}
          {result.possible_causes && (
            <div className="flex items-start gap-3 rounded-xl bg-secondary p-4">
              <Leaf className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
              <div>
                <p className="text-xs font-medium text-muted-foreground">Possible Causes</p>
                <p className="text-sm text-foreground">{result.possible_causes}</p>
              </div>
            </div>
          )}

          {/* Preventive Measures */}
          {result.preventive_measures && (
            <div className="flex items-start gap-3 rounded-xl bg-primary/8 p-4">
              <Shield className="mt-0.5 h-5 w-5 shrink-0 text-blue-500" />
              <div>
                <p className="text-xs font-medium text-muted-foreground">Preventive Measures</p>
                <p className="text-sm text-foreground">{result.preventive_measures}</p>
              </div>
            </div>
          )}

          {/* Treatment */}
          {result.treatment_suggestions && (
            <div className="flex items-start gap-3 rounded-xl bg-primary/8 p-4">
              <Pill className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
              <div>
                <p className="text-xs font-medium text-muted-foreground">Suggested Treatment</p>
                <p className="text-sm font-medium text-foreground">{result.treatment_suggestions}</p>
              </div>
            </div>
          )}

          <Button variant="nature" className="mt-2" onClick={handleDownload}>
            <Download className="mr-2 h-4 w-4" />
            Download Report
          </Button>
        </div>
      ) : (
        <div className="flex flex-1 flex-col items-center justify-center text-muted-foreground">
          <ShieldCheck className="mb-3 h-12 w-12 opacity-30" />
          <p className="text-sm">Upload and analyze a leaf image to see results</p>
        </div>
      )}
    </div>
  );
};

export default ResultPanel;
