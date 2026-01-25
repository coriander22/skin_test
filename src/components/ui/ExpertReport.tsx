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

interface ReportData {
  summary: string;
  skinType: string;
  metrics: {
    dryness: number;
    redness: number;
    sensitivity: number;
    hydration: number;
  };
  suggestions: string[];
  warnings: string[];
}

interface ExpertReportProps {
  imagePreview: string;
  onReset: () => void;
}

// Mock report data - in real app this would come from AI analysis
const mockReportData: ReportData = {
  summary:
    "经过 AI 视觉模型深度分析，您的皮肤整体状态良好。检测到轻微的皮肤干燥和少量色素沉着，建议加强日常保湿护理并注意防晒。未发现明显的炎症或皮肤病变迹象。",
  skinType: "混合偏干型",
  metrics: {
    dryness: 65,
    redness: 25,
    sensitivity: 40,
    hydration: 55,
  },
  suggestions: [
    "建议每日使用含有透明质酸成分的保湿精华",
    "外出时涂抹 SPF30 以上的防晒霜",
    "避免使用含酒精的护肤产品",
    "保持充足的饮水量，每日 2000ml 以上",
    "如症状持续，建议就医咨询皮肤科医生",
  ],
  warnings: [
    "检测到轻微干燥区域，需加强保湿",
    "部分区域有轻微色素不均",
  ],
};

export const ExpertReport: React.FC<ExpertReportProps> = ({
  imagePreview,
  onReset,
}) => {
  const handleSaveReport = () => {
    // In real implementation, this would generate and download an image
    alert("报告保存功能开发中，敬请期待！");
  };

  const handleConsult = () => {
    alert("在线专家咨询功能开发中，敬请期待！");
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
                肤质类型：{mockReportData.skinType}
              </p>
            </div>
          </div>
          <img
            src={imagePreview}
            alt="Analyzed skin"
            className="w-16 h-16 rounded-xl object-cover ring-2 ring-border"
          />
        </div>

        {/* Summary Section */}
        <div className="mb-8">
          <h4 className="text-sm font-medium text-muted-foreground mb-3 flex items-center gap-2">
            <FileText className="w-4 h-4" />
            诊断摘要
          </h4>
          <p className="text-foreground leading-relaxed bg-secondary/50 p-4 rounded-xl">
            {mockReportData.summary}
          </p>
        </div>

        {/* Metrics Grid */}
        <div className="mb-8">
          <h4 className="text-sm font-medium text-muted-foreground mb-4 flex items-center gap-2">
            <Shield className="w-4 h-4" />
            分项评分
          </h4>
          <div className="grid grid-cols-2 gap-4">
            <MetricBar
              icon={<Droplets className="w-4 h-4" />}
              label="干燥度"
              value={mockReportData.metrics.dryness}
              colorClass="bg-warning"
            />
            <MetricBar
              icon={<Sun className="w-4 h-4" />}
              label="红肿度"
              value={mockReportData.metrics.redness}
              colorClass="bg-destructive"
            />
            <MetricBar
              icon={<AlertTriangle className="w-4 h-4" />}
              label="敏感度"
              value={mockReportData.metrics.sensitivity}
              colorClass="bg-warning"
            />
            <MetricBar
              icon={<Droplets className="w-4 h-4" />}
              label="水润度"
              value={mockReportData.metrics.hydration}
              colorClass="bg-primary"
            />
          </div>
        </div>

        {/* Warnings */}
        {mockReportData.warnings.length > 0 && (
          <div className="mb-8">
            <h4 className="text-sm font-medium text-muted-foreground mb-3 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4" />
              注意事项
            </h4>
            <div className="space-y-2">
              {mockReportData.warnings.map((warning, i) => (
                <div
                  key={i}
                  className="flex items-start gap-3 p-3 bg-warning/10 rounded-xl"
                >
                  <AlertTriangle className="w-4 h-4 text-warning mt-0.5 flex-shrink-0" />
                  <p className="text-sm text-foreground">{warning}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Suggestions */}
        <div className="mb-8">
          <h4 className="text-sm font-medium text-muted-foreground mb-3 flex items-center gap-2">
            <CheckCircle className="w-4 h-4" />
            针对性建议
          </h4>
          <div className="space-y-2">
            {mockReportData.suggestions.map((suggestion, i) => (
              <div
                key={i}
                className="flex items-start gap-3 p-3 bg-success/5 rounded-xl"
              >
                <div className="w-5 h-5 rounded-full bg-success/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-xs font-medium text-success">
                    {i + 1}
                  </span>
                </div>
                <p className="text-sm text-foreground">{suggestion}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Disclaimer */}
        <div className="p-4 bg-muted/50 rounded-xl mb-8">
          <p className="text-xs text-muted-foreground text-center">
            ⚠️ 免责声明：本报告由 AI
            算法生成，仅供参考，不能替代专业医疗诊断。如有皮肤问题，请及时就医。
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4">
          <Button
            onClick={handleSaveReport}
            className="flex-1 h-12 bg-primary hover:bg-primary/90 text-primary-foreground rounded-xl"
          >
            <Download className="w-5 h-5 mr-2" />
            保存报告为图片
          </Button>
          <Button
            onClick={handleConsult}
            variant="outline"
            className="flex-1 h-12 border-primary text-primary hover:bg-primary/5 rounded-xl"
          >
            <MessageCircle className="w-5 h-5 mr-2" />
            咨询在线专家
          </Button>
        </div>
      </div>

      {/* New Analysis Button */}
      <div className="text-center mt-8">
        <Button
          variant="ghost"
          onClick={onReset}
          className="text-muted-foreground hover:text-foreground"
        >
          开始新的检测
        </Button>
      </div>
    </div>
  );
};

interface MetricBarProps {
  icon: React.ReactNode;
  label: string;
  value: number;
  colorClass: string;
}

const MetricBar: React.FC<MetricBarProps> = ({ icon, label, value, colorClass }) => {
  const getValueLabel = (v: number) => {
    if (v < 30) return "正常";
    if (v < 60) return "轻微";
    if (v < 80) return "中等";
    return "偏高";
  };

  return (
    <div className="p-4 bg-secondary/30 rounded-xl">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2 text-muted-foreground">
          {icon}
          <span className="text-sm">{label}</span>
        </div>
        <span className="text-sm font-medium text-foreground">
          {getValueLabel(value)}
        </span>
      </div>
      <div className="h-2 bg-muted rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-700 ${colorClass}`}
          style={{ width: `${value}%` }}
        />
      </div>
      <p className="text-xs text-muted-foreground mt-1 text-right">{value}%</p>
    </div>
  );
};
