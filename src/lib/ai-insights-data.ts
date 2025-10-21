import { CheckCircle, Zap, Clock, AlertTriangle, BarChart, TrendingUp, Users, Smile, Frown, UserX } from "lucide-react";
import type { AiInsightStat, ChurnPredictor, RiskyMember, PlanPerformance, CustomerSentiment } from "./types";

export const aiInsightStats: AiInsightStat[] = [
    { name: "AI Accuracy", value: "100%", icon: CheckCircle },
    { name: "Analysis Areas", value: "8", icon: Zap },
    { name: "Updates", value: "Real-time", icon: Clock },
]

export const businessOverview = {
    totalMembers: 174,
    activeMembers: 84,
    activeRate: 1.2,
    totalRevenue: 828645,
    netProfit: 439645,
    profitMargin: 53.1
}

export const churnPrediction = {
    accuracy: 100,
    highRiskMembers: 101,
    predictors: [
        { name: "Membership Plan", importance: 66.9, impact: "High", value: 0.669 },
        { name: "Last Login Activity", importance: 11.0, impact: "Low", value: 0.110 },
        { name: "Total Spending", importance: 6.7, impact: "Low", value: 0.067 },
        { name: "Membership Duration", importance: 5.5, impact: "Low", value: 0.055 },
        { name: "Average Transaction", importance: 4.6, impact: "Low", value: 0.046 },
    ] as ChurnPredictor[],
    top5RiskyMembers: [
        { id: "1", name: "Suchitra Kamsing", initials: "SK", churnRisk: 100 },
        { id: "2", name: "Wilawan Ninrat", initials: "WN", churnRisk: 100 },
        { id: "3", name: "Malika Somwang", initials: "MS", churnRisk: 100 },
        { id: "4", name: "Boonchai Manopakorn", initials: "BM", churnRisk: 100 },
        { id: "5", name: "Somporn Jankaew", initials: "SJ", churnRisk: 100 },
    ] as RiskyMember[]
}

export const planPerformance: PlanPerformance[] = [
    { name: "No Plan", members: 0, retention: 0 },
    { name: "1 year contract", members: 39, retention: 100 },
    { name: "6 Months contract", members: 38, retention: 100 },
    { name: "3 Months contract", members: 5, retention: 100 },
    { name: "Monthly", members: 1, retention: 100 },
]

export const customerSentiments: CustomerSentiment[] = [
    { name: "ERROR", count: 43, percentage: 39.4, icon: AlertTriangle },
    { name: "NEUTRAL", count: 30, percentage: 27.5, icon: Smile },
    { name: "NEGATIVE", count: 17, percentage: 15.6, icon: Frown },
    { name: "POSITIVE", count: 13, percentage: 11.9, icon: Smile },
    { name: "MIXED", count: 6, percentage: 5.5, icon: UserX },
]
