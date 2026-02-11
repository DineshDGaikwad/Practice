import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'surveys',
    pathMatch: 'full'
  },
  {
    path: 'surveys',
    loadComponent: () => import('./features/survey-viewer/survey-list.component').then(m => m.SurveyListComponent)
  },
  {
    path: 'survey/:id',
    loadComponent: () => import('./features/survey-viewer/survey-viewer.component').then(m => m.SurveyViewerComponent)
  },
  {
    path: 'creator',
    loadComponent: () => import('./features/survey-creator/survey-creator.component').then(m => m.SurveyCreatorComponent)
  },
  {
    path: 'dashboard',
    loadComponent: () => import('./features/dashboard/dashboard.component').then(m => m.DashboardComponent)
  },
  {
    path: '**',
    redirectTo: 'surveys'
  }
];
