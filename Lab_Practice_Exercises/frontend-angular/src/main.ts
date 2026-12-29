import {bootstrapApplication} from '@angular/platform-browser';
import {provideRouter} from '@angular/router';
import {provideHttpClient} from '@angular/common/http';
import {provideAnimations} from '@angular/platform-browser/animations';
import {App, routes} from './app';
bootstrapApplication(App,{providers:[provideRouter(routes),provideHttpClient(),provideAnimations()]}).catch(console.error);
