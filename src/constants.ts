/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Condition, GuidelineSection } from "./types";

// ─── Colors & Tokens ─────────────────────────────────────────────────────────
export const COLORS = {
  P: "#06302c",
  PL: "#e8f0ef",
  SG: "#388e3c",
  SM: "#8bc34a",
  SL: "#ecf2eb",
  IM: "#03a9f4",
  IL: "#e9f2f9",
  EM: "#f44336",
  EL: "#ffd9e8",
  GM: "#b0adad",
  GL: "#f0efef",
  WM: "#ff9800",
  DIV: "rgba(0,0,0,0.12)",
  TP: "#0f172a",
  TS: "rgba(15,23,42,0.6)",
  AVATAR_BG: "#e4e0dc",
};

export const STATUS_COLORS: Record<string, { bg: string; c: string }> = {
  Approved: { bg: COLORS.SL, c: COLORS.SM },
  "In Review": { bg: COLORS.IL, c: COLORS.IM },
  Deprecated: { bg: COLORS.EL, c: COLORS.EM },
  Draft: { bg: COLORS.GL, c: COLORS.GM },
};

export const GUIDELINE_COLORS: Record<string, { bd: string; c: string }> = {
  "DSM-5-TR": { bd: COLORS.P, c: COLORS.P },
  "ICD-11": { bd: COLORS.IM, c: COLORS.IM },
};

// ─── Static Data ─────────────────────────────────────────────────────────────
export const ALL_CONDITIONS: Condition[] = [
  { id:1,  name:"Anorexia Nervosa",                                       category:"Feeding & Eating",               code:"6B80", guideline:"DSM-5-TR", status:"Approved",   updated:"Jan 3, 2026 – 8:00 AM",  population:"All Ages",       reviewer:"Dr. Sarah Chen",   overview:"A serious eating disorder characterised by an abnormally low body weight, intense fear of gaining weight, and a distorted perception of weight.",                                         refs:["DSM-5-TR Official Criteria","Clinical Practice Guidelines for Eating Disorders"] },
  { id:2,  name:"Attention-Deficit Hyperactivity Disorder (ADHD)",        category:"Neurodevelopmental",             code:"6B80", guideline:"ICD-11",   status:"In Review",  updated:"Jan 3, 2026 – 8:00 AM",  population:"Young and Adult", reviewer:"Dr. John Doe",     overview:"A persistent pattern of inattention and/or hyperactivity-impulsivity that interferes with functioning or development.",                                                             refs:["ICD-11 Official Documentation","Clinical guidelines and criteria"] },
  { id:3,  name:"Single Depressive Episode",                              category:"Anxiety & Fear-Related",         code:"6B80", guideline:"DSM-5-TR", status:"Deprecated", updated:"Jan 3, 2026 – 8:00 AM",  population:"Adult",           reviewer:"Dr. Maria Lopez",  overview:"A period of at least two weeks when a person experienced a depressed mood or loss of interest or pleasure in daily activities.",                                                     refs:["DSM-5-TR Mood Disorders Section","WHO Mental Health Guidelines"] },
  { id:4,  name:"Obsessive-Compulsive Disorder (OCD)",                    category:"Obsessive-Compulsive & Related", code:"F42",  guideline:"ICD-11",   status:"Draft",      updated:"Jan 3, 2026 – 8:00 AM",  population:"All Ages",        reviewer:"Dr. Kim Park",     overview:"A disorder in which people have recurring, unwanted thoughts, ideas, or sensations that drive them to do something repetitively.",                                                   refs:["ICD-11 OCD Criteria","NICE Clinical Guidelines CG31"] },
  { id:5,  name:"Generalised Anxiety Disorder",                           category:"Anxiety & Fear-Related",         code:"6B00", guideline:"ICD-11",   status:"Approved",   updated:"Jan 14, 2026 – 10:30 AM",population:"Adult",           reviewer:"Dr. Priya Nair",   overview:"A disorder characterised by excessive anxiety and worry about a number of events or activities, occurring more days than not for at least six months.",                              refs:["ICD-11 Anxiety Disorders","NICE Guideline CG113"] },
  { id:6,  name:"Post-Traumatic Stress Disorder (PTSD)",                  category:"Trauma & Stress-Related",        code:"6B40", guideline:"DSM-5-TR", status:"In Review",  updated:"Jan 1, 2026 – 9:15 AM",  population:"Adult",           reviewer:"Dr. Alice Morgan", overview:"A psychiatric disorder that may occur in people who have experienced or witnessed a traumatic event such as a natural disaster, a serious accident, or war.",                       refs:["DSM-5-TR Trauma-Related Disorders","International Trauma Guidelines"] },
  { id:7,  name:"Bipolar I Disorder",                                     category:"Mood Disorders",                 code:"6A60", guideline:"ICD-11",   status:"Approved",   updated:"Mar 20, 2026 – 2:00 PM",  population:"Adult",           reviewer:"Dr. James Turner", overview:"A mental disorder characterised by episodes of mania and depression.",                                                                                                                refs:["ICD-11 Mood Disorders","CANMAT Clinical Guidelines"] },
  { id:8,  name:"Schizophrenia",                                          category:"Psychotic Disorders",            code:"6A20", guideline:"DSM-5-TR", status:"Draft",      updated:"Mar 10, 2026 – 11:45 AM", population:"Adult",           reviewer:"Dr. Lena Kovacs",  overview:"A chronic and severe mental disorder affecting how a person thinks, feels, and behaves.",                                                                                           refs:["DSM-5-TR Schizophrenia Spectrum","NICE Guideline CG178"] },
  { id:9,  name:"Borderline Personality Disorder",                        category:"Personality Disorders",          code:"6D11", guideline:"ICD-11",   status:"In Review",  updated:"Apr 28, 2026 – 3:30 PM",  population:"Adult",           reviewer:"Dr. Hana Yilmaz", overview:"A mental health disorder that impacts the way you think and feel about yourself and others.",                                                                                      refs:["ICD-11 Personality Disorders","APA BPD Treatment Guidelines"] },
  { id:10, name:"Single Depressive Episode (Recurrent)",                  category:"Anxiety & Fear-Related",         code:"F32",  guideline:"DSM-5-TR", status:"Deprecated", updated:"Jan 3, 2026 – 8:00 AM",  population:"All Ages",        reviewer:"Dr. Tom Bradley",  overview:"Recurrent depressive disorder involves repeated depressive episodes without a history of independent episodes of mood elevation.",                                                  refs:["DSM-5-TR Depression Criteria","Clinical Depression Guidelines"] },
  { id:11, name:"ADHD (Combined Presentation)",                           category:"Anxiety & Fear-Related",         code:"F90",  guideline:"DSM-5-TR", status:"Deprecated", updated:"Jan 3, 2026 – 8:00 AM",  population:"Young and Adult", reviewer:"Dr. Ren Watanabe", overview:"Combined presentation ADHD features both inattentive and hyperactive-impulsive symptoms.",                                                                                          refs:["DSM-5-TR ADHD Chapter","Combined Presentation Clinical Guide"] },
  { id:12, name:"ADHD (Predominantly Inattentive)",                       category:"Obsessive-Compulsive & Related", code:"6C91", guideline:"ICD-11",   status:"Draft",      updated:"Jan 3, 2026 – 8:00 AM",  population:"Young and Adult", reviewer:"Dr. Fatima Hassan",overview:"Predominantly inattentive ADHD involves persistent patterns of inattention more prominent than hyperactive symptoms.",                                                                    refs:["ICD-11 ADHD Subtypes","Inattentive ADHD Clinical Criteria"] },
  { id:13, name:"OCD – Specified Subtype",                                category:"Obsessive-Compulsive & Related", code:"6B20", guideline:"ICD-11",   status:"Draft",      updated:"Jan 3, 2026 – 8:00 AM",  population:"All Ages",        reviewer:"Dr. Oren Blum",   overview:"This OCD subtype covers presentations requiring additional clinical specification beyond the primary OCD diagnosis.",                                                             refs:["ICD-11 OCD Subtype Criteria","Subspecialty OCD Treatment Guidelines"] },
];

export const GUIDELINE_SECTIONS: GuidelineSection[] = [
  { id:"description",     label:"Description" },
  { id:"diagnostic",      label:"Inclusions and Exclusions" },
  { id:"requirements",    label:"Diagnostic Requirements" },
  { id:"clinical",        label:"Additional Clinical Features" },
  { id:"scoring",         label:"Scoring Summary" },
  { id:"boundary",        label:"Boundary with Normality (Threshold)" },
  { id:"course",          label:"Course Features" },
  { id:"developmental",   label:"Developmental Presentations" },
  { id:"gender",          label:"Sex- and/or Gender-Related Features" },
  { id:"differential",    label:"Boundaries with Other Disorders (Differential Diagnosis)" },
];

export const ALL_CATS = [...new Set(ALL_CONDITIONS.map(c=>c.category))];
export const TABS = ["Overview","Guidelines","Decision Units (8)","Change History"];
