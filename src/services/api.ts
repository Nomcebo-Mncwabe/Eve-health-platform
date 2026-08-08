import { 
  Article, 
  DailyFact, 
  MythItem, 
  QuizQuestion, 
  QuizResult, 
  CommunityPost, 
  ResearchQuestion, 
  ResearchSubmission, 
  UserProfile, 
  OrgInsightData, 
  AdminStats 
} from '../types';

import { 
  mockUserProfile, 
  mockDailyFact, 
  mockArticles, 
  mockMyths, 
  mockQuizQuestions, 
  mockCommunityPosts, 
  mockResearchQuestionnaire, 
  mockOrgInsightData, 
  mockAdminStats, 
  mockAdminArticleQueue, 
  mockFlaggedPosts 
} from '../data/mockData';

// Mutable in-memory store for demo session state
let localUserProfile: UserProfile = { ...mockUserProfile };
let localCommunityPosts: CommunityPost[] = [...mockCommunityPosts];
let localSubmissions: ResearchSubmission[] = [];
let localFlaggedPosts = [...mockFlaggedPosts];

export async function getUserProfile(): Promise<UserProfile> {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 50));
  return { ...localUserProfile };
}

export async function getDailyFact(): Promise<DailyFact> {
  await new Promise(resolve => setTimeout(resolve, 50));
  return { ...mockDailyFact };
}

export async function getArticles(category?: string, query?: string): Promise<Article[]> {
  await new Promise(resolve => setTimeout(resolve, 50));
  let result = [...mockArticles];
  
  if (category && category !== 'All') {
    result = result.filter(a => a.category.toLowerCase() === category.toLowerCase());
  }
  
  if (query && query.trim() !== '') {
    const q = query.toLowerCase();
    result = result.filter(a => 
      a.title.toLowerCase().includes(q) || 
      a.summary.toLowerCase().includes(q) || 
      a.overview.toLowerCase().includes(q)
    );
  }
  
  return result;
}

export async function getArticleById(id: string): Promise<Article | null> {
  await new Promise(resolve => setTimeout(resolve, 50));
  const found = mockArticles.find(a => a.id === id);
  if (found) {
    // Increment articles read count locally
    localUserProfile.articlesReadCount += 1;
  }
  return found || null;
}

export async function getMyths(): Promise<MythItem[]> {
  await new Promise(resolve => setTimeout(resolve, 50));
  return [...mockMyths];
}

export async function submitMythAnswer(mythId: string, userChoice: boolean): Promise<{ isCorrect: boolean; streak: number; myth: MythItem }> {
  await new Promise(resolve => setTimeout(resolve, 50));
  const myth = mockMyths.find(m => m.id === mythId) || mockMyths[0];
  const isCorrect = myth.isTrue === userChoice;
  
  if (isCorrect) {
    localUserProfile.mythStreak += 1;
    if (localUserProfile.mythStreak > localUserProfile.bestStreak) {
      localUserProfile.bestStreak = localUserProfile.mythStreak;
    }
  } else {
    localUserProfile.mythStreak = 0;
  }
  
  return {
    isCorrect,
    streak: localUserProfile.mythStreak,
    myth
  };
}

export async function getQuiz(): Promise<QuizQuestion[]> {
  await new Promise(resolve => setTimeout(resolve, 50));
  return [...mockQuizQuestions];
}

export async function submitQuiz(answers: Record<string, number>): Promise<QuizResult> {
  await new Promise(resolve => setTimeout(resolve, 50));
  
  let correct = 0;
  mockQuizQuestions.forEach(q => {
    if (answers[q.id] === q.correctIndex) {
      correct += 1;
    }
  });

  const scoreBefore = 45; // baseline pre-assessment
  const scoreAfter = Math.round((correct / mockQuizQuestions.length) * 100);
  const improvementPercentage = Math.max(0, scoreAfter - scoreBefore);

  // Update profile score
  localUserProfile.knowledgeScore = scoreAfter;

  return {
    scoreBefore,
    scoreAfter,
    improvementPercentage,
    strongestTopic: 'Contraception & Barrier Methods',
    nextTopicToExplore: 'Perimenopause & Endocrine Shifts',
    correctAnswersCount: correct,
    totalQuestions: mockQuizQuestions.length,
    recommendedArticleIds: ['art-1', 'art-2', 'art-5']
  };
}

export async function getCommunityPosts(channelId?: string): Promise<CommunityPost[]> {
  await new Promise(resolve => setTimeout(resolve, 50));
  if (channelId && channelId !== 'all') {
    return localCommunityPosts.filter(p => p.channelId.toLowerCase() === channelId.toLowerCase());
  }
  return [...localCommunityPosts];
}

export async function createCommunityPost(channelId: string, content: string, title?: string): Promise<CommunityPost> {
  await new Promise(resolve => setTimeout(resolve, 100));
  const newPost: CommunityPost = {
    id: `post-${Date.now()}`,
    channelId,
    authorName: 'Anonymous Student',
    timestamp: 'Just now',
    title: title || '',
    content,
    likes: 1,
    repliesCount: 0,
    replies: []
  };
  localCommunityPosts.unshift(newPost);
  return newPost;
}

export async function flagCommunityPost(postId: string, reason: string): Promise<{ success: boolean }> {
  await new Promise(resolve => setTimeout(resolve, 50));
  const post = localCommunityPosts.find(p => p.id === postId);
  if (post) {
    post.isFlagged = true;
    post.flagReason = reason;
  }
  localFlaggedPosts.unshift({
    id: `flag-${Date.now()}`,
    postContent: post?.content || 'Flagged content',
    author: post?.authorName || 'Anonymous',
    reason,
    timestamp: 'Just now'
  });
  return { success: true };
}

export async function getQuestionnaire(): Promise<ResearchQuestion[]> {
  await new Promise(resolve => setTimeout(resolve, 50));
  return [...mockResearchQuestionnaire];
}

export async function submitQuestionnaire(submission: ResearchSubmission): Promise<{ success: boolean; answeredCount: number }> {
  await new Promise(resolve => setTimeout(resolve, 100));
  if (submission.consented) {
    localSubmissions.push(submission);
    localUserProfile.researchQuestionsAnswered += Object.keys(submission.answers).length;
  }
  return {
    success: true,
    answeredCount: Object.keys(submission.answers).length
  };
}

export async function getInsights(): Promise<OrgInsightData> {
  await new Promise(resolve => setTimeout(resolve, 50));
  return { ...mockOrgInsightData };
}

export async function getAdminStats(): Promise<{ stats: AdminStats; articlesQueue: typeof mockAdminArticleQueue; flaggedPosts: typeof localFlaggedPosts }> {
  await new Promise(resolve => setTimeout(resolve, 50));
  return {
    stats: {
      ...mockAdminStats,
      flaggedPostsCount: localFlaggedPosts.length
    },
    articlesQueue: mockAdminArticleQueue,
    flaggedPosts: localFlaggedPosts
  };
}
