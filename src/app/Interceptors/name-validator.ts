import { Injectable,inject } from '@angular/core';
import {
  HttpEvent,
  HttpHandler,
  HttpInterceptor,
  HttpRequest,
  HttpErrorResponse,
  HttpResponse
} from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { tap, finalize } from 'rxjs/operators';
import { LoaderService } from '../Service/loader-service';

@Injectable()
export class NameValidatorInterceptor implements HttpInterceptor {

  private loaderService = inject(LoaderService);



  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    // Show loader for all API requests
    this.loaderService.setLoading(true);

    // Validate name only for product save/update requests
    {
     
      
  
       

    return next.handle(req).pipe(
      tap({
        next: (event) => {
          if (event instanceof HttpResponse) {
            console.log('API Success:', req.url);
          }
        },
        error: (err) => {
          console.error('API Error:', err);
        }
      }),
      finalize(() => this.loaderService.setLoading(false))
    );
  }
}
}