
import React, { useState } from "react";
import { ImageUploader } from "@/components/ui/ImageUploader";
import { ScanningAnalysis } from "@/components/ui/ScanningAnalysis";
import { ExpertReport } from "@/components/ui/ExpertReport";
import { Scan, Shield, Sparkles } from "lucide-react";
import { SkinAnalysisResult } from "@/lib/zhipu";

type AnalysisStage = "upload" | "analyzing" | "report";

const Index = () => {
  const [stage, setStage] = useState<AnalysisStage>("upload");
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [analysisResult, setAnalysisResult] = useState<SkinAnalysisResult | null>(null);

  const handleImageUpload = (file: File, preview: string) => {
    setUploadedImage(preview);
    setStage("analyzing");
    setAnalysisResult(null);
  };

  const handleAnalysisComplete = (result: SkinAnalysisResult) => {
    setAnalysisResult(result);
    setStage("report");
  };

  const handleAnalysisError = () => {
    setStage("upload");
    setUploadedImage(null);
    setAnalysisResult(null);
  };

  const handleReset = () => {
    setStage("upload");
    setUploadedImage(null);
    setAnalysisResult(null);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 backdrop-blur-lg bg-background/80 border-b border-border">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
              <Scan className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h1 className="font-semibold text-foreground text-sm sm:text-base">
                AI 皮肤检测专家
              </h1>
              <p className="text-xs text-muted-foreground hidden sm:block">
                智能皮肤健康分析
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Shield className="w-4 h-4 text-success" />
            <span className="hidden sm:inline">隐私安全保护</span>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 sm:py-12">
        {/* Title Section - Only show on upload stage */}
        {stage === "upload" && (
          <div className="text-center mb-12 fade-in">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/5 text-primary rounded-full mb-6">
              <Sparkles className="w-4 h-4" />
              <span className="text-sm font-medium">AI 驱动 · 精准分析</span>
            </div>
            
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4 leading-tight">
              AI 皮肤健康
              <br className="sm:hidden" />
              <span className="text-primary">智能检测专家</span>
            </h2>
            
            <p className="text-muted-foreground max-w-xl mx-auto text-sm sm:text-base">
              上传皮肤照片，获取专业级的 AI
              智能分析报告，了解您的皮肤健康状况并获得个性化护理建议
            </p>
          </div>
        )}

        {/* Content based on stage */}
        <div className="max-w-4xl mx-auto">
          {stage === "upload" && (
            <ImageUploader onImageUpload={handleImageUpload} />
          )}

          {stage === "analyzing" && uploadedImage && (
            <ScanningAnalysis
              imagePreview={uploadedImage}
              onComplete={handleAnalysisComplete}
              onError={handleAnalysisError}
            />
          )}

          {stage === "report" && uploadedImage && analysisResult && (
            <ExpertReport 
              imagePreview={uploadedImage} 
              data={analysisResult}
              onReset={handleReset} 
            />
          )}
        </div>

        {/* Features - Only show on upload stage */}
        {stage === "upload" && (
          <div className="mt-16 grid sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
            {[
              {
                icon: <Scan className="w-6 h-6" />,
                title: "AI 深度分析",
                desc: "多维度皮肤特征识别",
              },
              {
                icon: <Shield className="w-6 h-6" />,
                title: "专业评估",
                desc: "基于医学标准的健康报告",
              },
              {
                icon: <Sparkles className="w-6 h-6" />,
                title: "个性化建议",
                desc: "量身定制的护肤方案",
              },
            ].map((feature, i) => (
              <div
                key={i}
                className="p-6 rounded-2xl bg-card border border-border shadow-sm hover:shadow-md transition-shadow text-center"
              >
                <div className="w-12 h-12 mx-auto rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-4">
                  {feature.icon}
                </div>
                <h3 className="font-semibold text-foreground mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-muted-foreground">{feature.desc}</p>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default Index;
