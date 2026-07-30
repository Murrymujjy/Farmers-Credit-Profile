import axios from "axios";

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? "/api",
  timeout: 15000,
});

export type EducationLevel = string;

export interface FarmerProfileInput {
  age: number;
  years_in_community: number;
  education_level: string;
  phone_access: boolean;
  sector: "rural" | "urban";
  women_support_access: boolean;
  model?: string;
}

export interface PredictResponse {
  model: string;
  prediction: number;
  approved: boolean;
  confidence: number | null;
  tips: string[];
}

export interface ModelInfo {
  key: string;
  label: string;
  description: string;
  available: boolean;
}

export interface BatchRow {
  age: number;
  years_in_community: number;
  education_level: number;
  phone_access: number;
  sector: number;
  women_support_access: number;
  prediction: number;
  approved: boolean;
  confidence: number | null;
  [key: string]: unknown;
}

export interface BatchResponse {
  model: string;
  rows: BatchRow[];
  summary: {
    total: number;
    approved: number;
    declined: number;
    approval_rate: number;
  };
}

export interface ChatbotResponse {
  reply: string;
  prediction: number | null;
  confidence: number | null;
  profile?: FarmerProfileInput;
}

export interface FeatureImportance {
  model: string;
  features: { feature: string; importance: number }[];
}

export async function fetchModels(): Promise<{ default: string | null; models: ModelInfo[] }> {
  const { data } = await api.get("/models");
  return data;
}

export async function fetchEducationLevels(): Promise<string[]> {
  const { data } = await api.get("/education-levels");
  return data.levels;
}

export async function predictFarmer(profile: FarmerProfileInput): Promise<PredictResponse> {
  const { data } = await api.post("/predict", profile);
  return data;
}

export async function predictBatch(file: File, model?: string): Promise<BatchResponse> {
  const form = new FormData();
  form.append("file", file);
  const { data } = await api.post("/predict/batch", form, {
    params: model ? { model } : undefined,
    headers: { "Content-Type": "multipart/form-data" },
  });
  return data;
}

export async function fetchSampleCsv(): Promise<string> {
  const { data } = await api.get("/predict/batch/sample-csv");
  return data.csv;
}

export async function askChatbot(prompt: string): Promise<ChatbotResponse> {
  const { data } = await api.post("/chatbot", { prompt });
  return data;
}

export async function fetchFeatureImportance(model?: string): Promise<FeatureImportance> {
  const { data } = await api.get("/insights/feature-importance", { params: model ? { model } : undefined });
  return data;
}
