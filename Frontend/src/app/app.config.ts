import { ApplicationConfig, importProvidersFrom } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { provideHttpClient, withInterceptors, HttpClient } from '@angular/common/http';
import { authInterceptor } from './config/interceptors';
import { TranslateModule, TranslateLoader } from '@ngx-translate/core';
import { Observable } from 'rxjs';

// We maken onze eigen loader die NOOIT crasht op argumenten
export class SimpleCustomLoader implements TranslateLoader {
  constructor(private http: HttpClient) {}
  getTranslation(lang: string): Observable<any> {
    // Angular 19 zoekt standaard in de 'public' map
    return this.http.get(`./assets/i18n/${lang}.json`);
  }
}

export function MyLoaderFactory(http: HttpClient) {
  return new SimpleCustomLoader(http);
}

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideHttpClient(withInterceptors([authInterceptor])),
    importProvidersFrom(
      TranslateModule.forRoot({
        defaultLanguage: 'nl',
        loader: {
          provide: TranslateLoader,
          useFactory: MyLoaderFactory,
          deps: [HttpClient]
        }
      })
    )
  ]
};
