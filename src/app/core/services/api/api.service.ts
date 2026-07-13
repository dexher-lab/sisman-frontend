import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

import { APP_CONFIG } from '@core/config/app.config';

@Injectable({
  providedIn: 'root',
})

export class ApiService {
  protected readonly http = inject(HttpClient);
  
  protected readonly apiUrl = APP_CONFIG.apiUrl;
}
