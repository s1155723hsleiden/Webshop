import {HttpHandlerFn, HttpRequest} from '@angular/common/http';
import {inject} from '@angular/core';
import {LoginService} from '../services/login.service';

export function authInterceptor(req: HttpRequest<unknown>, next: HttpHandlerFn) {
  const loginService = inject(LoginService);
  const authToken = loginService.getToken();

  // List of endpoints that should always be public (no auth required)
  const publicEndpoints = [
    '/api/category'
  ];

  // Check if this is a public endpoint
  const isPublicEndpoint = publicEndpoints.some(endpoint => req.url.includes(endpoint));

  // Only add auth header if:
  // 1. We have a token AND
  // 2. It's not a public endpoint
  if (authToken && !isPublicEndpoint) {
    const cleanToken = authToken.replace(/\s/g, '');

    const newRequest = req.clone({
      setHeaders: {
        'Authorization': 'Bearer ' + cleanToken
      }
    });

    return next(newRequest);
  }

  // If we have a token and it's not a public endpoint, add it anyway
  // (for endpoints that allow but don't require auth)
  if (authToken && isPublicEndpoint) {
    console.log('Skipping auth header for public endpoint:', req.url);
    return next(req);
  }

  return next(req);
}
