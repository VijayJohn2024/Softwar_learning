import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZoneChangeDetection, inject } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient, HttpClient } from '@angular/common/http';

import { routes } from './app.routes';
import { TrackerService } from './services/tracker.service';
import { MockTrackerService } from './services/mock-tracker.service';
import { ApiTrackerService } from './services/api-tracker.service';
import { GoogleSheetsService } from './services/google-sheets.service';
import { environment } from '../environments/environment';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideHttpClient(),
    GoogleSheetsService,
    {
      provide: TrackerService,
      useFactory: () => {
        if (environment.useMockApi) {
          return new MockTrackerService();
        } else {
          const httpClient = inject(HttpClient);
          return new ApiTrackerService(httpClient);
        }
      }
    }
  ]
};
