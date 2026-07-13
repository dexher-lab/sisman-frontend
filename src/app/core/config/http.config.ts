import { provideHttpClient, withInterceptors } from '@angular/common/http';

export const HTTP_CONFIG = provideHttpClient(
  withInterceptors([]),
);
