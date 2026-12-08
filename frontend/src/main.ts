import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { AppComponent } from './app/comanda/app.component';
import { routes } from './app/comanda/routes';
import { authInterceptor } from './app/comanda/state';
bootstrapApplication(AppComponent,{providers:[provideRouter(routes),provideHttpClient(withInterceptors([authInterceptor]))]})
  .catch(error=>console.error(error));
