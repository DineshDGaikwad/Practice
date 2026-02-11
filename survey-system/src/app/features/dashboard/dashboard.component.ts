import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { SurveyDataService } from '../../core/services/survey-data.service';
import { Survey, SurveyResponse, SurveyListItem } from '../../core/models/survey.model';
import { forkJoin } from 'rxjs';

interface SurveyStats {
  survey: Survey;
  responses: SurveyResponse[];
  responseCount: number;
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  stats: SurveyStats[] = [];
  totalSurveys = 0;
  totalResponses = 0;
  loading = true;

  constructor(
    private surveyService: SurveyDataService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadDashboardData();
  }

  private loadDashboardData(): void {
    forkJoin({
      surveys: this.surveyService.getSurveys(),
      allResponses: this.surveyService.getAllResponses()
    }).subscribe({
      next: ({ surveys, allResponses }) => {
        this.totalSurveys = surveys.length;
        this.totalResponses = allResponses.length;
        
        surveys.forEach((surveyItem: SurveyListItem) => {
          this.surveyService.getSurvey(surveyItem.id).subscribe((survey: Survey | null) => {
            if (survey) {
              const responses = allResponses.filter(r => r.surveyId === survey.id);
              this.stats.push({
                survey,
                responses,
                responseCount: responses.length
              });
            }
          });
        });
        
        this.loading = false;
      }
    });
  }

  viewSurveyResponses(surveyId: string): void {
    console.log('View responses for:', surveyId);
  }

  goBack(): void {
    this.router.navigate(['/surveys']);
  }

  exportData(stat: SurveyStats): void {
    const dataStr = JSON.stringify(stat.responses, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${stat.survey.title}-responses.json`;
    link.click();
  }
}
