import React, { useState } from "react";
import { Search, ShieldAlert, Sparkles, Layout, Brain, RotateCcw, CheckSquare, Square } from "lucide-react";
import { useFeatureFlags, FeatureFlags } from "../../contexts/FeatureToggleContext";
import { Modal, Button, Typography, Input } from "../../components/ui";
import { cn } from "../../lib/utils";

interface FeatureToggleModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type ToggleCategory = "Workflow Compliance" | "UI Enhancements" | "Analysis & Intelligence" | "System Logic";

interface ToggleItem {
  key: keyof FeatureFlags;
  label: string;
  description: string;
  category: ToggleCategory;
}

const CATEGORY_ICONS: Record<ToggleCategory, React.ReactNode> = {
  "Workflow Compliance": <ShieldAlert size={14} />,
  "UI Enhancements": <Layout size={14} />,
  "Analysis & Intelligence": <Sparkles size={14} />,
  "System Logic": <Brain size={14} />
};

export function FeatureToggleModal({ isOpen, onClose }: FeatureToggleModalProps) {
  const { flags, setFlag, setAllFlags, resetToDefaults, activeCount } = useFeatureFlags();
  const [search, setSearch] = useState("");

  if (!isOpen) return null;

  const toggleItems: ToggleItem[] = [
    {
      key: "FEATURE_SINGLE_HYPOTHESIS",
      label: "Single Hypothesis Input",
      description: "Restricts hypothesis input to a single field instead of multiple sections.",
      category: "UI Enhancements"
    },
    {
      key: "FEATURE_CLIENT_STATUS_BADGES",
      label: "Client Status Badges",
      description: "Shows visual status indicators (Conflicts, In Progress, etc.) on the client list cards.",
      category: "UI Enhancements"
    },
    {
      key: "FEATURE_CLINICAL_NOTES_STRIP",
      label: "Clinical Notes Summary",
      description: "Displays a collapsible summary of recent clinical notes in Evidence and Analysis workspaces.",
      category: "UI Enhancements"
    },
    {
      key: "FEATURE_ASSESSMENT_GATE",
      label: "Assessment Activation Guard",
      description: "Requires an active assessment to be selected before accessing Analysis, Evidence, or Report workspaces.",
      category: "Workflow Compliance"
    },
    {
      key: "FEATURE_PRIOR_ASSESSMENT_COMPARE",
      label: "Prior Assessment Comparison",
      description: "Shows a collapsible sidebar with prior assessment summaries when a new assessment is active.",
      category: "UI Enhancements"
    },
    {
      key: "FEATURE_DOCUMENT_COMPLETENESS_GATE",
      label: "Document Completeness Gate",
      description: "Requires all required documents to be mapped to an assessment before moving to Analysis.",
      category: "System Logic"
    },
    {
      key: "FEATURE_EVIDENCE_CONFLICT_DETECTION",
      label: "Evidence Conflict Detection",
      description: "Highlights conflicting responses within the Transcript view in the Evidence workspace.",
      category: "Analysis & Intelligence"
    },
    {
      key: "FEATURE_CONFIDENCE_BADGE",
      label: "Confidence Badging",
      description: "Shows High/Med/Low confidence badges next to dynamically extracted criteria.",
      category: "UI Enhancements"
    },
    {
      key: "FEATURE_SEQUENTIAL_REPORT_REVIEW",
      label: "Sequential Report Review",
      description: "Forces clinicians to mark each section of a report as 'Reviewed' before allowing download.",
      category: "Workflow Compliance"
    },
    {
      key: "FEATURE_REPORT_COMPLETENESS_CHECK",
      label: "Report Completeness Warning",
      description: "Shows a warning modal if any accepted Evidence mappings are missing from the final Report.",
      category: "Workflow Compliance"
    },
    {
      key: "FEATURE_SUGGESTED_NEXT_STEPS",
      label: "Suggested Next Steps",
      description: "Auto-generates clinical next steps based on the current body of accepted evidence.",
      category: "Analysis & Intelligence"
    },
    {
      key: "FEATURE_ASSESSMENT_SCORING_AUTO",
      label: "Auto Assessment Scoring",
      description: "Automatically computes scores for questionnaires like PHQ-9 instead of just extracting values.",
      category: "System Logic"
    },
    {
      key: "FEATURE_DASHBOARD_ANALYTICS",
      label: "Dashboard Analytics",
      description: "Shows global stats (cases in progress, queue size) on the main Patient List screen.",
      category: "UI Enhancements"
    }
  ];

  const grouped = toggleItems.reduce((acc, item) => {
    if (!acc[item.category]) acc[item.category] = [];
    acc[item.category].push(item);
    return acc;
  }, {} as Record<ToggleCategory, ToggleItem[]>);

  const categories = Object.keys(grouped) as ToggleCategory[];

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={
        <div className="flex items-center gap-3">
          <div className="bg-primary text-white p-2 rounded-lg shrink-0">
            <Brain size={20} />
          </div>
          <div>
            <Typography variant="h3" className="m-0">Development Feature Toggles</Typography>
            <div className="text-[13px] text-text-secondary flex items-center gap-1.5 mt-0.5">
              <span>{activeCount} features active</span>
              <div className="w-1 h-1 rounded-full bg-slate-300" />
              <span>Audit Sandbox Mode</span>
            </div>
          </div>
        </div>
      }
      width={700}
      footer={
        <div className="w-full flex items-center justify-between">
          <div className="text-[12px] text-text-secondary">
            Restart session if major workflow guardrails change.
          </div>
          <Button variant="primary" onClick={onClose}>
            Done
          </Button>
        </div>
      }
    >
      {/* Settings Bar */}
      <div className="flex items-center gap-4 bg-slate-50 p-4 border border-divider rounded-xl mb-6">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary" />
          <Input 
            placeholder="Search features..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9"
          />
        </div>
        <div className="flex gap-2">
          <Button variant="ghost" size="sm" onClick={() => setAllFlags(true)} className="text-primary hover:text-primary">
            <CheckSquare size={14} className="mr-1.5" /> All On
          </Button>
          <Button variant="ghost" size="sm" onClick={() => setAllFlags(false)} className="text-text-secondary hover:text-text-primary">
            <Square size={14} className="mr-1.5" /> All Off
          </Button>
          <Button variant="outline" size="sm" onClick={resetToDefaults}>
            <RotateCcw size={14} className="mr-1.5" /> Reset
          </Button>
        </div>
      </div>

      {categories.map(category => {
        const items = grouped[category].filter(i => 
          i.label.toLowerCase().includes(search.toLowerCase()) || 
          i.description.toLowerCase().includes(search.toLowerCase())
        );

        if (items.length === 0) return null;

        return (
          <div key={category} className="mb-8 last:mb-0">
            <div className="flex items-center gap-2 mb-4 text-[12px] font-bold text-slate-600 uppercase tracking-wider">
              <span className="text-primary">{CATEGORY_ICONS[category]}</span>
              {category}
            </div>
            <div className="grid gap-3">
              {items.map(item => (
                <div key={item.key} className={cn(
                  "flex items-start gap-4 p-4 rounded-xl border transition-all duration-200",
                  flags[item.key] ? "bg-white border-primary/20 shadow-sm" : "bg-slate-50 border-transparent shadow-none"
                )}>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <div className={cn(
                        "text-[14px] font-semibold",
                        flags[item.key] ? "text-primary" : "text-text-primary"
                      )}>
                        {item.label}
                      </div>
                      {flags[item.key] && (
                        <div className="text-[10px] font-bold uppercase tracking-wider text-primary bg-primary-light px-1.5 py-[2px] rounded">
                          Active
                        </div>
                      )}
                    </div>
                    <div className="text-[13px] text-text-secondary leading-relaxed">
                      {item.description}
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer shrink-0 mt-1">
                    <input 
                      type="checkbox"
                      className="sr-only peer"
                      checked={flags[item.key]}
                      onChange={(e) => setFlag(item.key, e.target.checked)}
                    />
                    <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                  </label>
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </Modal>
  );
}
