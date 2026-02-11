export interface Survey {
  id: string;
  title: string;
  description?: string;
  json: any;
  createdAt: Date;
  updatedAt: Date;
}

export interface SurveyResponse {
  id: string;
  surveyId: string;
  data: any;
  completedAt: Date;
}

export interface SurveyListItem {
  id: string;
  title: string;
  description?: string;
  responseCount: number;
  createdAt: Date;
}
