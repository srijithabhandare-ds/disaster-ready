export type EmergencyCategoryId =
  | 'natural'
  | 'industrial'
  | 'transport'
  | 'biological'
  | 'medical';

export interface EmergencyCategoryMeta {
  id: EmergencyCategoryId;
  code: string;
  title: string;
  subtitle: string;
  description: string;
}

export interface EmergencyGuide {
  id: number;
  slug: string;
  title: string;
  category: EmergencyCategoryId;
  shortDescription: string;
  keywords: string[];
  iconKey: string;
  whatIsHappening: string;
  howToRecognise: string[];
  before: {
    preparednessTips: string[];
  };
  during: {
    whatToDoImmediately: string[];
    whatNotToDo: string[];
    helpingSomeoneElse: string[];
  };
  after: {
    whatToDoAfter: string[];
  };
  whenToContactEmergency: string;
  recommendedHelplines: string[];
  officialReferences: string[];
  sharedGuidanceNote?: string;
  sharedProtocolSlug?: string;
  relatedSlugs: string[];
  expertReviewNote?: string;
}
