import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { appConfig } from './app/app.config';
import { App } from './app/app';
import { routes } from './app/app.routes';
import { provideHttpClient,withInterceptorsFromDi,HTTP_INTERCEPTORS } from '@angular/common/http';
import { NameValidatorInterceptor } from './app/Interceptors/name-validator';


bootstrapApplication(App,{ ...appConfig,
  providers:[
    ...(appConfig.providers || []),
      provideHttpClient(withInterceptorsFromDi()), // enables DI interceptors
    {
      provide: HTTP_INTERCEPTORS,
      useClass: NameValidatorInterceptor,
      multi: true
    },
    provideRouter(routes),
    
  ]}
)
  .catch((err) => console.error(err));
