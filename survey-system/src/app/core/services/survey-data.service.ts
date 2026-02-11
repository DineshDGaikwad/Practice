import { Injectable } from '@angular/core';
import { Observable, of, delay } from 'rxjs';
import { Survey, SurveyResponse, SurveyListItem } from '../models/survey.model';
import { LocalStorageService } from './local-storage.service';

@Injectable({
  providedIn: 'root'
})
export class SurveyDataService {
  private readonly SURVEYS_KEY = 'surveys';
  private readonly RESPONSES_KEY = 'responses';

  constructor(private storage: LocalStorageService) {
    this.initializeSampleData();
  }

  private initializeSampleData(): void {
    if (!this.storage.getItem(this.SURVEYS_KEY)) {
      const sampleSurvey: Survey = {
        id: '1',
        title: 'Complete Survey Demo - All Question Types',
        description: 'Comprehensive demo showcasing all available question types',
        json: {
          title: 'Complete Survey Demo',
          description: 'This survey demonstrates all available question types',
          showProgressBar: 'top',
          showQuestionNumbers: 'on',
          pages: [
            {
              name: 'page1',
              title: 'Text Input Questions',
              elements: [
                { type: 'text', name: 'fullname', title: 'Full Name', isRequired: true, placeholder: 'Enter your full name' },
                { type: 'text', name: 'email', title: 'Email Address', inputType: 'email', isRequired: true, validators: [{ type: 'email' }] },
                { type: 'text', name: 'phone', title: 'Phone Number', inputType: 'tel', placeholder: '+1 (555) 000-0000' },
                { type: 'text', name: 'age', title: 'Age', inputType: 'number', min: 18, max: 100 },
                { type: 'comment', name: 'bio', title: 'Tell us about yourself', rows: 4, placeholder: 'Write a brief bio...' }
              ]
            },
            {
              name: 'page2',
              title: 'Choice Questions',
              elements: [
                { 
                  type: 'radiogroup', 
                  name: 'gender', 
                  title: 'Gender', 
                  isRequired: true,
                  choices: ['Male', 'Female', 'Non-binary', 'Prefer not to say'] 
                },
                { 
                  type: 'checkbox', 
                  name: 'interests', 
                  title: 'Select your interests (multiple)', 
                  isRequired: true,
                  choices: ['Technology', 'Sports', 'Music', 'Art', 'Travel', 'Reading', 'Gaming', 'Cooking'] 
                },
                { 
                  type: 'dropdown', 
                  name: 'country', 
                  title: 'Country', 
                  isRequired: true,
                  choices: ['USA', 'UK', 'Canada', 'Australia', 'India', 'Germany', 'France', 'Japan', 'Other'] 
                },
                { 
                  type: 'tagbox', 
                  name: 'skills', 
                  title: 'Select your skills (searchable multi-select)', 
                  choices: ['JavaScript', 'Python', 'Java', 'C++', 'React', 'Angular', 'Vue', 'Node.js', 'Django', 'Spring'] 
                }
              ]
            },
            {
              name: 'page3',
              title: 'Rating & Ranking',
              elements: [
                { 
                  type: 'rating', 
                  name: 'satisfaction', 
                  title: 'Overall Satisfaction', 
                  isRequired: true,
                  rateMin: 1,
                  rateMax: 5,
                  minRateDescription: 'Very Dissatisfied',
                  maxRateDescription: 'Very Satisfied'
                },
                { 
                  type: 'rating', 
                  name: 'nps', 
                  title: 'How likely are you to recommend us? (NPS)', 
                  rateMin: 0,
                  rateMax: 10,
                  minRateDescription: 'Not at all likely',
                  maxRateDescription: 'Extremely likely'
                },
                { 
                  type: 'ranking', 
                  name: 'priorities', 
                  title: 'Rank these features by importance', 
                  isRequired: true,
                  choices: ['Price', 'Quality', 'Customer Service', 'Speed', 'Reliability'] 
                }
              ]
            },
            {
              name: 'page4',
              title: 'Boolean & Image',
              elements: [
                { 
                  type: 'boolean', 
                  name: 'subscribe', 
                  title: 'Subscribe to newsletter?', 
                  isRequired: true,
                  labelTrue: 'Yes, sign me up!',
                  labelFalse: 'No, thanks'
                },
                { 
                  type: 'boolean', 
                  name: 'terms', 
                  title: 'I agree to terms and conditions', 
                  isRequired: true 
                },
                { 
                  type: 'imagepicker', 
                  name: 'avatar', 
                  title: 'Choose your avatar', 
                  choices: [
                    { value: 'lion', imageLink: 'https://api.dicebear.com/7.x/avataaars/svg?seed=lion' },
                    { value: 'cat', imageLink: 'https://api.dicebear.com/7.x/avataaars/svg?seed=cat' },
                    { value: 'dog', imageLink: 'https://api.dicebear.com/7.x/avataaars/svg?seed=dog' },
                    { value: 'bird', imageLink: 'https://api.dicebear.com/7.x/avataaars/svg?seed=bird' }
                  ],
                  imageFit: 'cover',
                  imageHeight: 150,
                  imageWidth: 150
                }
              ]
            },
            {
              name: 'page5',
              title: 'Matrix Questions',
              elements: [
                { 
                  type: 'matrix', 
                  name: 'service_quality', 
                  title: 'Rate our service quality', 
                  isRequired: true,
                  columns: ['Poor', 'Fair', 'Good', 'Very Good', 'Excellent'],
                  rows: ['Response Time', 'Product Quality', 'Customer Support', 'Value for Money']
                },
                { 
                  type: 'matrixdropdown', 
                  name: 'product_feedback', 
                  title: 'Product Feedback', 
                  columns: [
                    { name: 'quality', title: 'Quality', cellType: 'dropdown', choices: ['Poor', 'Average', 'Good', 'Excellent'] },
                    { name: 'price', title: 'Price', cellType: 'dropdown', choices: ['Too Expensive', 'Fair', 'Good Value'] },
                    { name: 'recommend', title: 'Recommend?', cellType: 'boolean' }
                  ],
                  rows: ['Product A', 'Product B', 'Product C']
                }
              ]
            },
            {
              name: 'page6',
              title: 'Advanced Questions',
              elements: [
                { 
                  type: 'multipletext', 
                  name: 'contact', 
                  title: 'Contact Information', 
                  items: [
                    { name: 'home', title: 'Home Phone' },
                    { name: 'work', title: 'Work Phone' },
                    { name: 'mobile', title: 'Mobile Phone' }
                  ]
                },
                { 
                  type: 'file', 
                  name: 'resume', 
                  title: 'Upload your resume', 
                  maxSize: 5242880,
                  acceptedTypes: '.pdf,.doc,.docx'
                },
                { 
                  type: 'signaturepad', 
                  name: 'signature', 
                  title: 'Please sign here' 
                }
              ]
            },
            {
              name: 'page7',
              title: 'Dynamic & Panel',
              elements: [
                { 
                  type: 'paneldynamic', 
                  name: 'family_members', 
                  title: 'Family Members', 
                  templateElements: [
                    { type: 'text', name: 'name', title: 'Name', isRequired: true },
                    { type: 'text', name: 'age', title: 'Age', inputType: 'number' },
                    { type: 'dropdown', name: 'relation', title: 'Relation', choices: ['Spouse', 'Child', 'Parent', 'Sibling', 'Other'] }
                  ],
                  panelCount: 1,
                  minPanelCount: 1,
                  maxPanelCount: 10,
                  panelAddText: 'Add Family Member',
                  panelRemoveText: 'Remove'
                }
              ]
            },
            {
              name: 'page8',
              title: 'Final Feedback',
              elements: [
                { 
                  type: 'html', 
                  name: 'info', 
                  html: '<h3>Thank you for your time!</h3><p>Your feedback is valuable to us.</p>' 
                },
                { 
                  type: 'comment', 
                  name: 'final_comments', 
                  title: 'Any final comments or suggestions?', 
                  rows: 5 
                },
                { 
                  type: 'expression', 
                  name: 'completion_time', 
                  title: 'Survey completion time', 
                  expression: 'today()' 
                }
              ]
            }
          ],
          completedHtml: '<h3>Survey Completed!</h3><p>Thank you for completing this comprehensive survey demo.</p>'
        },
        createdAt: new Date(),
        updatedAt: new Date()
      };
      this.storage.setItem(this.SURVEYS_KEY, [sampleSurvey]);
      this.storage.setItem(this.RESPONSES_KEY, []);
    }
  }

  getSurveys(): Observable<SurveyListItem[]> {
    const surveys = this.storage.getItem<Survey[]>(this.SURVEYS_KEY) || [];
    const responses = this.storage.getItem<SurveyResponse[]>(this.RESPONSES_KEY) || [];
    
    const items: SurveyListItem[] = surveys.map(s => ({
      id: s.id,
      title: s.title,
      description: s.description,
      responseCount: responses.filter(r => r.surveyId === s.id).length,
      createdAt: s.createdAt
    }));
    
    return of(items).pipe(delay(100));
  }

  getSurvey(id: string): Observable<Survey | null> {
    const surveys = this.storage.getItem<Survey[]>(this.SURVEYS_KEY) || [];
    const survey = surveys.find(s => s.id === id) || null;
    return of(survey).pipe(delay(100));
  }

  saveSurvey(survey: Survey): Observable<Survey> {
    const surveys = this.storage.getItem<Survey[]>(this.SURVEYS_KEY) || [];
    const index = surveys.findIndex(s => s.id === survey.id);
    
    if (index >= 0) {
      surveys[index] = { ...survey, updatedAt: new Date() };
    } else {
      surveys.push(survey);
    }
    
    this.storage.setItem(this.SURVEYS_KEY, surveys);
    return of(survey).pipe(delay(100));
  }

  deleteSurvey(id: string): Observable<void> {
    const surveys = this.storage.getItem<Survey[]>(this.SURVEYS_KEY) || [];
    const filtered = surveys.filter(s => s.id !== id);
    this.storage.setItem(this.SURVEYS_KEY, filtered);
    return of(void 0).pipe(delay(100));
  }

  saveResponse(response: SurveyResponse): Observable<SurveyResponse> {
    const responses = this.storage.getItem<SurveyResponse[]>(this.RESPONSES_KEY) || [];
    responses.push(response);
    this.storage.setItem(this.RESPONSES_KEY, responses);
    return of(response).pipe(delay(100));
  }

  getResponses(surveyId: string): Observable<SurveyResponse[]> {
    const responses = this.storage.getItem<SurveyResponse[]>(this.RESPONSES_KEY) || [];
    const filtered = responses.filter(r => r.surveyId === surveyId);
    return of(filtered).pipe(delay(100));
  }

  getAllResponses(): Observable<SurveyResponse[]> {
    const responses = this.storage.getItem<SurveyResponse[]>(this.RESPONSES_KEY) || [];
    return of(responses).pipe(delay(100));
  }
}
