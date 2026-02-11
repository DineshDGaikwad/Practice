import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { SurveyDataService } from '../../core/services/survey-data.service';
import { SurveyListItem } from '../../core/models/survey.model';

@Component({
  selector: 'app-survey-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './survey-list.component.html',
  styleUrls: ['./survey-list.component.scss']
})
export class SurveyListComponent implements OnInit {
  surveys: SurveyListItem[] = [];
  loading = true;

  constructor(
    private surveyService: SurveyDataService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadSurveys();
  }

  loadSurveys(): void {
    this.surveyService.getSurveys().subscribe({
      next: (surveys) => {
        this.surveys = surveys;
        this.loading = false;
      }
    });
  }

  takeSurvey(id: string): void {
    this.router.navigate(['/survey', id]);
  }

  createSurvey(): void {
    this.router.navigate(['/creator']);
  }

  viewDashboard(): void {
    this.router.navigate(['/dashboard']);
  }
}
