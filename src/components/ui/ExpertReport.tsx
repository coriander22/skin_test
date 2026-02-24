
import React from "react";
import {
  FileText,
  Download,
  MessageCircle,
  AlertTriangle,
  CheckCircle,
  Droplets,
  Sun,
  Shield,
} from "lucide-react";
import { Button } from "./button";
import { SkinAnalysisResult } from "@/lib/zhipu";

interface ExpertReportProps {
  imagePreview: string;
  data: SkinAnalysisResult;
  onReset: () => void;
}

export const ExpertReport: React.FC<ExpertReportProps> = ({
  imagePreview,
  data,
  onReset,
}) => {
  const handleSaveReport = () => {
    alert("报告保存功能开发中，敬请期待！");
  };

  const handleConsult = () => {
    alert("在线专家咨询功能开发中，敬请期待！");
  };

  // Fallback defaults in case AI returns incomplete data
  const metrics = data.metrics || {
    dryness: 0,
    redness: 0,
    sensitivity: 0,
    hydration: 0,
  };

  return (
    <div className="w-full max-w-4xl mx-auto fade-in">
      {/* Report Header */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-success/10 text-success rounded-full mb-4">
          <CheckCircle className="w-4 h-4" />
          <span className="text-sm font-medium">分析完成</span>
        </div>
        <h2 className="text-2xl font-bold text-foreground">
          皮肤健康分析报告
        </h2>
        <p className="text-muted-foreground mt-2">
          生成时间：{new Date().toLocaleString("zh-CN")}
        </p>
      </div>

      {/* Main Report Card */}
      <div className="report-paper p-8">
        {/* Report Header with Logo */}
        <div className="flex items-center justify-between pb-6 border-b border-border mb-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
              <FileText className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground">AI 皮肤检测报告</h3>
              <p className="text-sm text-muted-foreground">
                肤质类型：{data.skinType || "未识别"}
              </p>
            </div>
          </div>
          <img
            src={imagePreview}
            alt="User skin"
            className="w-16 h-16 rounded-lg object-cover border border-border"
          />
        </div>

        {/* AI Summary */}
        <div className="mb-8 p-4 bg-primary/5 rounded-xl border border-primary/10">
          <h4 className="font-semibold text-foreground mb-2 flex items-center gap-2">
            <Shield className="w-4 h-4 text-primary" />
            综合诊断意见
          </h4>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {data.summary || "暂无分析摘要"}
          </p>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            {
              label: "干燥度",
              value: metrics.dryness,
              icon: Sun,
              color: "text-orange-500",
              bg: "bg-orange-500/10",
            },
            {
              label: "泛红度",
              value: metrics.redness,
              icon: AlertTriangle,
              color: "text-red-500",
              bg: "bg-red-500/10",
            },
            {
              label: "敏感度",
              value: metrics.sensitivity,
              icon: Shield,
              color: "text-purple-500",
              bg: "bg-purple-500/10",
            },
            {
              label: "水润度",
              value: metrics.hydration,
              icon: Droplets,
              color: "text-blue-500",
              bg: "bg-blue-500/10",
            },
          ].map((metric, i) => (
            <div key={i} className="p-4 rounded-xl bg-accent/50 text-center">
              <div
                className={`w-8 h-8 mx-auto rounded-full ${metric.bg} flex items-center justify-center mb-2`}
              >
                <metric.icon className={`w-4 h-4 ${metric.color}`} />
              </div>
              <div className="text-2xl font-bold text-foreground mb-1">
                {metric.value}
              </div>
              <div className="text-xs text-muted-foreground">{metric.label}</div>
            </div>
          ))}
        </div>

        {/* Suggestions & Warnings */}
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h4 className="font-semibold text-foreground mb-4 flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-success" />
              护理建议
            </h4>
            <ul className="space-y-3">
              {data.suggestions?.map((suggestion, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                  <span className="w-1.5 h-1.5 rounded-full bg-success mt-1.5 shrink-0" />
                  {suggestion}
                </li>
              ))}
              {!data.suggestions?.length && (
                <li className="text-sm text-muted-foreground">暂无建议</li>
              )}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-warning" />
              风险提示
            </h4>
            <ul className="space-y-3">
              {data.warnings?.map((warning, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                  <span className="w-1.5 h-1.5 rounded-full bg-warning mt-1.5 shrink-0" />
                  {warning}
                </li>
              ))}
              {!data.warnings?.length && (
                <li className="text-sm text-muted-foreground">暂无风险提示</li>
              )}
            </ul>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
        <Button variant="outline" onClick={onReset} className="gap-2">
          重新检测
        </Button>
        <Button variant="outline" onClick={handleSaveReport} className="gap-2">
          <Download className="w-4 h-4" />
          保存报告
        </Button>
        <Button onClick={handleConsult} className="gap-2">
          <MessageCircle className="w-4 h-4" />
          咨询专家
        </Button>
      </div>
    </div>
  );
};
