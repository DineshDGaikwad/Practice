import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { SurveyCreatorModule } from 'survey-creator-angular';
import { SurveyCreatorModel } from 'survey-creator-core';
import { SurveyDataService } from '../../core/services/survey-data.service';
import { Survey } from '../../core/models/survey.model';

@Component({
  selector: 'app-survey-creator',
  standalone: true,
  imports: [CommonModule, SurveyCreatorModule],
  templateUrl: './survey-creator.component.html',
  styleUrls: ['./survey-creator.component.scss']
})
export class SurveyCreatorComponent implements OnInit {
  creatorModel!: SurveyCreatorModel;

  constructor(
    private surveyService: SurveyDataService,
    private router: Router
  ) {}

  ngOnInit(): void {
    const options = {
      showLogicTab: true,
      showTranslationTab: false,
      isAutoSave: false
    };

    this.creatorModel = new SurveyCreatorModel(options);
    
    this.creatorModel.saveSurveyFunc = (saveNo: number, callback: Function) => {
      this.saveSurvey();
      callback(saveNo, true);
    };
  }

  saveSurvey(): void {
    const surveyJson = this.creatorModel.JSON;
    
    const survey: Survey = {
      id: crypto.randomUUID(),
      title: surveyJson.title || 'Untitled Survey',
      description: surveyJson.description || '',
      json: surveyJson,
      createdAt: new Date(),
      updatedAt: new Date()
    };

    this.surveyService.saveSurvey(survey).subscribe({
      next: () => {
        alert('Survey saved successfully!');
        this.router.navigate(['/surveys']);
      }
    });
  }

  cancel(): void {
    this.router.navigate(['/surveys']);
  }
}
