import React, { useEffect, useState } from "react";
import { Loader2, Cpu, Eye, FileText } from "lucide-react";

interface ScanningAnalysisProps {
  imagePreview: string;
  onComplete: () => void;
}

const analysisSteps = [
  { icon: Eye, text: "正在识别皮肤特征...", duration: 1500 },
  { icon: Cpu, text: "正在调用视觉理解模型...", duration: 2000 },
  { icon: FileText, text: "正在生成专业分析报告...", duration: 1500 },
];

export const ScanningAnalysis: React.FC<ScanningAnalysisProps> = ({
  imagePreview,
  onComplete,
}) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [progress, setProgress] = useState(0);
  const [preliminaryData, setPreliminaryData] = useState({
    skinType: 0,
    inflammation: 0,
    hydration: 0,
  });

  useEffect(() => {
    let stepIndex = 0;
    let totalTime = 0;

    const runSteps = () => {
      if (stepIndex < analysisSteps.length) {
        setCurrentStep(stepIndex);
        const step = analysisSteps[stepIndex];
        
        setTimeout(() => {
          stepIndex++;
          runSteps();
        }, step.duration);
        
        totalTime += step.duration;
      } else {
        onComplete();
      }
    };

    runSteps();

    // Animate progress bar
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + 2;
      });
    }, 100);

    // Animate preliminary data
    const dataInterval = setInterval(() => {
      setPreliminaryData({
        skinType: Math.min(85, Math.random() * 100),
        inflammation: Math.min(35, Math.random() * 50),
        hydration: Math.min(70, Math.random() * 100),
      });
    }, 500);

    return () => {
      clearInterval(progressInterval);
      clearInterval(dataInterval);
    };
  }, [onComplete]);

  const CurrentIcon = analysisSteps[currentStep]?.icon || Loader2;

  return (
    <div className="w-full max-w-4xl mx-auto fade-in">
      {/* Progress Bar */}
      <div className="mb-8">
        <div className="h-1.5 bg-muted rounded-full overflow-hidden">
          <div
            className="h-full bg-primary rounded-full transition-all duration-300 progress-glow"
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="text-sm text-muted-foreground text-center mt-2">
          分析进度 {Math.round(progress)}%
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Image with Scan Line */}
        <div className="relative rounded-2xl overflow-hidden card-medical">
          <img
            src={imagePreview}
            alt="Skin analysis"
            className="w-full aspect-square object-cover"
          />
          
          {/* Scan Line Overlay */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="scan-line absolute inset-x-0 h-24" />
          </div>

          {/* Corner Markers */}
          <div className="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2 border-primary rounded-tl-lg" />
          <div className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-primary rounded-tr-lg" />
          <div className="absolute bottom-4 left-4 w-8 h-8 border-b-2 border-l-2 border-primary rounded-bl-lg" />
          <div className="absolute bottom-4 right-4 w-8 h-8 border-b-2 border-r-2 border-primary rounded-br-lg" />
        </div>

        {/* Analysis Status Card */}
        <div className="card-medical p-6 flex flex-col">
          {/* Current Step */}
          <div className="flex items-center gap-3 mb-6 p-4 bg-primary/5 rounded-xl">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
              <CurrentIcon className="w-5 h-5 text-primary animate-pulse" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">当前状态</p>
              <p className="font-medium text-foreground">
                {analysisSteps[currentStep]?.text || "分析完成"}
              </p>
            </div>
          </div>

          {/* Preliminary Results */}
          <div className="flex-1">
            <h4 className="text-sm font-medium text-muted-foreground mb-4">
              初步检测结果
            </h4>
            
            <div className="space-y-4">
              <PreliminaryMetric
                label="肤质健康度"
                value={preliminaryData.skinType}
                color="primary"
              />
              <PreliminaryMetric
                label="炎症程度"
                value={preliminaryData.inflammation}
                color="warning"
                inverted
              />
              <PreliminaryMetric
                label="水润度"
                value={preliminaryData.hydration}
                color="accent"
              />
            </div>
          </div>

          {/* Status Dots */}
          <div className="flex justify-center gap-2 mt-6">
            {analysisSteps.map((_, i) => (
              <div
                key={i}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  i <= currentStep ? "bg-primary" : "bg-muted"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

interface PreliminaryMetricProps {
  label: string;
  value: number;
  color: "primary" | "warning" | "accent";
  inverted?: boolean;
}

const PreliminaryMetric: React.FC<PreliminaryMetricProps> = ({
  label,
  value,
  color,
  inverted,
}) => {
  const colorClasses = {
    primary: "bg-primary",
    warning: "bg-warning",
    accent: "bg-accent-foreground",
  };

  return (
    <div>
      <div className="flex justify-between text-sm mb-1.5">
        <span className="text-muted-foreground">{label}</span>
        <span className="font-medium">{Math.round(value)}%</span>
      </div>
      <div className="h-2 bg-muted rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-500 ${colorClasses[color]}`}
          style={{ width: `${value}%`, opacity: inverted ? 0.7 : 1 }}
        />
      </div>
    </div>
  );
};
