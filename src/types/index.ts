export type VerificationStatus = 'DRAFT' | 'UNDER_REVIEW' | 'VERIFIED' | 'PUBLISHED';

export type LifeStageCategory = 
  | 'Puberty'
  | 'Menstruation'
  | 'Contraception'
  | 'Childbirth & Postpartum'
  | 'Menopause'
  | 'Reproductive Health'
  | 'Unbound';

export interface Article {
  id: string;
  title: string;
  category: LifeStageCategory;
  summary: string;
  content: string;
  overview: string;
  keyTakeaways: string[];
  readingTimeMinutes: number;
  author: string; // e.g. "EVE Research Team"
  verificationStatus: VerificationStatus;
  publishedDate: string;
  sources: { title: string; url?: string; publication?: string }[];
  featured?: boolean;
}

export interface DailyFact {
  id: string;
  title: string;
  fact: string;
  source: string;
  category: LifeStageCategory;
  relatedArticleId?: string;
}

export interface MythItem {
  id: string;
  statement: string;
  isTrue: boolean;
  explanation: string;
  why: string;
  source: string;
  category: LifeStageCategory;
}

export interface QuizQuestion {
  id: string;
  question: string;
  category: LifeStageCategory;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface QuizResult {
  scoreBefore: number;
  scoreAfter: number;
  improvementPercentage: number;
  strongestTopic: string;
  nextTopicToExplore: string;
  correctAnswersCount: number;
  totalQuestions: number;
  recommendedArticleIds: string[];
}

export interface CommunityPost {
  id: string;
  channelId: string; // 'puberty' | 'menstruation' | 'contraception' | 'childbirth' | 'menopause' | 'unbound'
  authorName: string; // e.g. "Anonymous Willow"
  authorAvatar?: string;
  timestamp: string;
  title?: string;
  content: string;
  likes: number;
  repliesCount: number;
  isFlagged?: boolean;
  flagReason?: string;
  isResearchQuestion?: boolean;
  researchQuestionData?: {
    questionId: string;
    questionText: string;
    options: string[];
  };
  replies?: CommunityReply[];
}

export interface CommunityReply {
  id: string;
  authorName: string;
  timestamp: string;
  content: string;
  likes: number;
}

export interface ResearchQuestion {
  id: string;
  title: string;
  category: LifeStageCategory;
  type: 'multiple_choice' | 'scale' | 'boolean' | 'text';
  questionText: string;
  options?: string[];
  scaleMin?: number;
  scaleMax?: number;
  scaleMinLabel?: string;
  scaleMaxLabel?: string;
}

export interface ResearchSubmission {
  questionnaireId?: string;
  questionId?: string;
  consented: boolean;
  answers: Record<string, string | number>;
  timestamp: string;
}

export interface UserProfile {
  firstName: string;
  surname: string;
  email: string;
  knowledgeScore: number;
  topicsExploredCount: number;
  mythStreak: number;
  bestStreak: number;
  researchQuestionsAnswered: number;
  articlesReadCount: number;
  recentlyExploredCategories: LifeStageCategory[];
}

export interface OrgInsightData {
  totalParticipants: number;
  avgKnowledgeScore: number;
  mostRequestedTopic: string;
  topKnowledgeGap: string;
  knowledgeImprovementPct: number;
  knowledgeGapsByTopic: { topic: string; gapScore: number; sampleSize: number }[];
  commonMisconceptions: { misconception: string; incorrectPct: number; category: string }[];
  mostRequestedTopics: { topic: string; interestPct: number }[];
  informationSources: { source: string; percentage: number }[];
  prePostImprovement: { preScore: number; postScore: number; improvementPct: number };
  lowSampleCategory: { topic: string; sampleSize: number; threshold: number };
}

export interface AdminStats {
  researchQuestionsCount: number;
  eligibleResponsesCount: number;
  articlesUnderReviewCount: number;
  publishedArticlesCount: number;
  flaggedPostsCount: number;
}

export type DemoViewMode = 'USER' | 'ADMIN' | 'ORGANISATION';
