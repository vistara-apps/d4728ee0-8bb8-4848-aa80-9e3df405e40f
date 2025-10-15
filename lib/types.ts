export interface User {
  fid: string;
  basename: string;
  walletAddress: string;
  baseResumeContent?: string;
  badges: Badge[];
  endorsements: Endorsement[];
}

export interface JobPosting {
  jobId: string;
  title: string;
  description: string;
  keywords: string[];
}

export interface OptimizedResume {
  optimizedResumeId: string;
  userId: string;
  jobPostingId: string;
  aiGeneratedSummary: string;
  aiSuggestedKeywords: string[];
  timestamp: string;
}

export interface Endorsement {
  endorsementId: string;
  endorserFid: string;
  endorseeFid: string;
  skill: string;
  timestamp: string;
  isVerified: boolean;
}

export interface Badge {
  badgeId: string;
  userId: string;
  badgeType: string;
  achievedDate: string;
}
