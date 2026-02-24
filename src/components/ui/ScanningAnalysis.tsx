
import React, { useEffect, useState } from "react";
import { Loader2, Cpu, Eye, FileText, AlertCircle } from "lucide-react";
import { analyzeSkinImage, SkinAnalysisResult } from "@/lib/zhipu";
import { useToast } from "@/hooks/use-toast";

interface ScanningAnalysisProps {
  imagePreview: string;
  onComplete: (result: SkinAnalysisResult) => void;
  onError: () => void;
}

const analysisSteps = [
  { icon: Eye, text: "正在识别皮肤特征..." },
  { icon: Cpu, text: "正在调用视觉理解模型..." },
  { icon: FileText, text: "正在生成专业分析报告..." },
];

export const ScanningAnalysis: React.FC<ScanningAnalysisProps> = ({
  imagePreview,
  onComplete,
  onError,
}) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [progress, setProgress] = useState(0);
  const { toast } = useToast();

  useEffect(() => {
    let isMounted = true;

    const startAnalysis = async () => {
      try {
        // Step 1: Image Pre-processing (Simulated)
        setCurrentStep(0);
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        // Step 2: AI Analysis
        if (!isMounted) return;
        setCurrentStep(1);
        
        console.log("Starting AI analysis...");
        const result = await analyzeSkinImage(imagePreview);
        console.log("AI Result:", result);

        if (!result.isSkin) {
          toast({
            variant: "destructive",
            title: "无法识别皮肤",
            description: result.reason || "请上传清晰的人类皮肤特写照片",
          });
          onError();
          return;
        }

        // Step 3: Report Generation (Simulated delay for UX)
        if (!isMounted) return;
        setCurrentStep(2);
        await new Promise(resolve => setTimeout(resolve, 1000));

        if (isMounted) {
          onComplete(result);
        }
      } catch (error) {
        console.error("Analysis failed:", error);
        toast({
          variant: "destructive",
          title: "分析失败",
          description: "服务暂时不可用，请稍后重试",
        });
        onError();
      }
    };

    startAnalysis();

    // Fake progress animation
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 90) return 90; // Hold at 90% until complete
        return prev + 1; // Slow progress
      });
    }, 200);

    return () => {
      isMounted = false;
      clearInterval(progressInterval);
    };
  }, [imagePreview, onComplete, onError, toast]);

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
          {analysisSteps[currentStep]?.text || "正在处理..."} {Math.round(progress)}%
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
          
          <div className="absolute inset-0 scan-line" />
          <div className="absolute inset-0 bg-primary/10 mix-blend-overlay" />
          
          {/* Overlay Grid */}
          <div className="absolute inset-0 grid grid-cols-4 grid-rows-4 opacity-30">
            {Array.from({ length: 16 }).map((_, i) => (
              <div key={i} className="border border-primary/20" />
            ))}
          </div>
        </div>

        {/* Analysis Steps */}
        <div className="flex flex-col justify-center space-y-8">
          {analysisSteps.map((step, index) => {
            const Icon = step.icon;
            const isActive = index === currentStep;
            const isCompleted = index < currentStep;

            return (
              <div
                key={index}
                className={`flex items-center gap-4 transition-all duration-500 ${
                  isActive || isCompleted ? "opacity-100" : "opacity-40"
                }`}
              >
                <div
                  className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-500 ${
                    isActive
                      ? "bg-primary text-primary-foreground scale-110 shadow-lg shadow-primary/30"
                      : isCompleted
                      ? "bg-success/20 text-success"
                      : "bg-muted text-muted-foreground"
                  }`}
                >
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <p
                    className={`font-medium transition-colors ${
                      isActive ? "text-primary" : "text-foreground"
                    }`}
                  >
                    {step.text}
                  </p>
                  {isActive && (
                    <p className="text-xs text-muted-foreground mt-1 animate-pulse">
                      正在处理中...
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
