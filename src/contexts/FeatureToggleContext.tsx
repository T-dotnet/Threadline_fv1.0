import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from "react";

export type FeatureFlags = {
  FEATURE_CLIENT_STATUS_BADGES: boolean;
  FEATURE_CLINICAL_NOTES_STRIP: boolean;
  FEATURE_ASSESSMENT_GATE: boolean;
  FEATURE_PRIOR_ASSESSMENT_COMPARE: boolean;
  FEATURE_DOCUMENT_COMPLETENESS_GATE: boolean;
  FEATURE_EVIDENCE_SOURCE_LINKS: boolean;
  FEATURE_WORKSPACE_STATUS_BAR: boolean;
  FEATURE_EQUALISED_MAPPING_ACTIONS: boolean;
  FEATURE_CONFIDENCE_BADGE: boolean;
  FEATURE_CONFLICT_RESOLUTION_GATE: boolean;
  FEATURE_HYPOTHESIS_FRAMING_PROMPT: boolean;
  FEATURE_DEFER_AS_PRIMARY_ACTION: boolean;
  FEATURE_UNCERTAINTY_INDICATOR: boolean;
  FEATURE_SEQUENTIAL_REPORT_REVIEW: boolean;
  FEATURE_REPORT_COMPLETENESS_CHECK: boolean;
  FEATURE_WORKSPACE_ALERTS_CONTEXT: boolean;
  FEATURE_COGNITIVE_LOOP_TRACKER: boolean;
  FEATURE_ASSESSMENT_DETAILS: boolean;
  FEATURE_SESSION_DETAILS: boolean;
  FEATURE_SINGLE_HYPOTHESIS: boolean;
  FEATURE_COMPACT_HUD: boolean;
  FEATURE_HIDE_EVIDENCE_BY_TAG: boolean;
  FEATURE_EVIDENCE_CONFLICT_DETECTION: boolean;
  FEATURE_SUGGESTED_NEXT_STEPS: boolean;
  FEATURE_ASSESSMENT_SCORING_AUTO: boolean;
  FEATURE_DASHBOARD_ANALYTICS: boolean;
};

const DEFAULT_FLAGS: FeatureFlags = {
  FEATURE_CLIENT_STATUS_BADGES: false,
  FEATURE_CLINICAL_NOTES_STRIP: false,
  FEATURE_ASSESSMENT_GATE: false,
  FEATURE_PRIOR_ASSESSMENT_COMPARE: true,
  FEATURE_DOCUMENT_COMPLETENESS_GATE: false,
  FEATURE_EVIDENCE_SOURCE_LINKS: false,
  FEATURE_WORKSPACE_STATUS_BAR: false,
  FEATURE_EQUALISED_MAPPING_ACTIONS: false,
  FEATURE_CONFIDENCE_BADGE: false,
  FEATURE_CONFLICT_RESOLUTION_GATE: false,
  FEATURE_HYPOTHESIS_FRAMING_PROMPT: false,
  FEATURE_DEFER_AS_PRIMARY_ACTION: false,
  FEATURE_UNCERTAINTY_INDICATOR: false,
  FEATURE_SEQUENTIAL_REPORT_REVIEW: false,
  FEATURE_REPORT_COMPLETENESS_CHECK: false,
  FEATURE_WORKSPACE_ALERTS_CONTEXT: false,
  FEATURE_COGNITIVE_LOOP_TRACKER: false,
  FEATURE_ASSESSMENT_DETAILS: false,
  FEATURE_SESSION_DETAILS: false,
  FEATURE_SINGLE_HYPOTHESIS: false,
  FEATURE_COMPACT_HUD: true,
  FEATURE_HIDE_EVIDENCE_BY_TAG: false,
  FEATURE_EVIDENCE_CONFLICT_DETECTION: false,
  FEATURE_SUGGESTED_NEXT_STEPS: false,
  FEATURE_ASSESSMENT_SCORING_AUTO: false,
  FEATURE_DASHBOARD_ANALYTICS: false,
};

interface FeatureToggleContextType {
  flags: FeatureFlags;
  setFlag: (key: keyof FeatureFlags, value: boolean) => void;
  setAllFlags: (value: boolean) => void;
  resetToDefaults: () => void;
  activeCount: number;
  activeAssessmentId: string | null;
  setActiveAssessmentId: (id: string | null) => void;
  activeClientId: string | null;
  setActiveClientId: (id: string | null) => void;
  useGroupedTabs: boolean;
  setUseGroupedTabs: (value: boolean) => void;
}

const FeatureToggleContext = createContext<FeatureToggleContextType | undefined>(undefined);

export function FeatureToggleProvider({ children }: { children: React.ReactNode }) {
  const [flags, setFlags] = useState<FeatureFlags>(() => {
    const saved = localStorage.getItem("feature_flags");
    return saved ? JSON.parse(saved) : DEFAULT_FLAGS;
  });

  const [activeAssessmentId, setActiveAssessmentId] = useState<string | null>("1");
  const [activeClientId, setActiveClientId] = useState<string | null>("125566");
  const [useGroupedTabs, setUseGroupedTabs] = useState<boolean>(true);

  useEffect(() => {
    localStorage.setItem("feature_flags", JSON.stringify(flags));
  }, [flags]);

  const activeCount = useMemo(() => Object.values(flags).filter(Boolean).length, [flags]);

  const setFlag = useCallback((key: keyof FeatureFlags, value: boolean) => {
    setFlags((prev) => {
      const next = { ...prev, [key]: value };
      if (key === "FEATURE_SINGLE_HYPOTHESIS" && value === true) {
        next.FEATURE_HYPOTHESIS_FRAMING_PROMPT = false;
        next.FEATURE_UNCERTAINTY_INDICATOR = false;
        next.FEATURE_DOCUMENT_COMPLETENESS_GATE = false;
      }
      return next;
    });
  }, []);

  const setAllFlags = useCallback((value: boolean) => {
    setFlags((prev) => {
      const entries = Object.keys(prev) as (keyof FeatureFlags)[];
      return entries.reduce((acc, key) => ({ ...acc, [key]: value }), {} as FeatureFlags);
    });
  }, []);

  const resetToDefaults = useCallback(() => {
    setFlags(DEFAULT_FLAGS);
  }, []);

  const contextValue = useMemo(() => ({
    flags, setFlag, setAllFlags, resetToDefaults, activeCount,
    activeAssessmentId, setActiveAssessmentId,
    activeClientId, setActiveClientId,
    useGroupedTabs, setUseGroupedTabs
  }), [
    flags, setFlag, setAllFlags, resetToDefaults, activeCount,
    activeAssessmentId, activeClientId, useGroupedTabs
  ]);

  return (
    <FeatureToggleContext.Provider value={contextValue}>
      {children}
    </FeatureToggleContext.Provider>
  );
}

export function useFeatureFlags() {
  const context = useContext(FeatureToggleContext);
  if (!context) throw new Error("useFeatureFlags must be used within a FeatureToggleProvider");
  return context;
}
