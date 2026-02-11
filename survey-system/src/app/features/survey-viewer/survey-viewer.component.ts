import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { SurveyModule } from 'survey-angular-ui';
import { Model } from 'survey-core';
import { SurveyDataService } from '../../core/services/survey-data.service';
import { Survey, SurveyResponse } from '../../core/models/survey.model';

@Component({
  selector: 'app-survey-viewer',
  standalone: true,
  imports: [CommonModule, SurveyModule],
  templateUrl: './survey-viewer.component.html',
  styleUrls: ['./survey-viewer.component.scss']
})
export class SurveyViewerComponent implements OnInit {
  surveyModel?: Model;
  loading = true;
  error = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private surveyService: SurveyDataService
  ) {}

  ngOnInit(): void {
    const surveyId = this.route.snapshot.paramMap.get('id');
    if (surveyId) {
      this.loadSurvey(surveyId);
    }
  }

  private loadSurvey(id: string): void {
    this.surveyService.getSurvey(id).subscribe({
      next: (survey) => {
        if (survey) {
          this.initializeSurvey(survey);
        } else {
          this.error = 'Survey not found';
        }
        this.loading = false;
      },
      error: () => {
        this.error = 'Failed to load survey';
        this.loading = false;
      }
    });
  }

  private initializeSurvey(survey: Survey): void {
    this.surveyModel = new Model(survey.json);
    
    this.surveyModel.onComplete.add((sender) => {
      this.handleComplete(survey.id, sender.data);
    });
  }

  private handleComplete(surveyId: string, data: any): void {
    const response: SurveyResponse = {
      id: crypto.randomUUID(),
      surveyId,
      data,
      completedAt: new Date()
    };

    this.surveyService.saveResponse(response).subscribe({
      next: () => {
        this.router.navigate(['/surveys']);
      }
    });
  }
}
