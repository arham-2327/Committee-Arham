import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import mockData from './mock-data.json';

@Injectable({ providedIn: 'root' })
export class ApiIntegrationService {
  get(endpoint: string): Observable<any> {
    return of((mockData as any)[endpoint]);
  }

  post(endpoint: string, payload: any): Observable<any> {
    // Simulate POST by returning success or created data
    if (endpoint === 'auth/login') {
      return of((mockData as any)[endpoint]);
    }
    if (endpoint === 'auth/signup') {
      return of((mockData as any)[endpoint]);
    }
    return of({ success: true, data: payload });
  }

  put(endpoint: string, payload: any): Observable<any> {
    // Simulate PUT
    return of({ success: true, data: payload });
  }

  delete(endpoint: string, id: number): Observable<any> {
    // Simulate DELETE
    return of({ success: true, id });
  }

  // Example endpoint-specific methods
  login(payload: any): Observable<any> {
    return this.post('auth/login', payload);
  }

  signup(payload: any): Observable<any> {
    return this.post('auth/signup', payload);
  }

  getCommitteeParticipants(): Observable<any> {
    return this.get('committee-participants');
  }

  getCommitteeList(): Observable<any> {
    return this.get('committee-list');
  }

  getProfile(): Observable<any> {
    return this.get('profile');
  }

  getNotifications(): Observable<any> {
    return this.get('notifications');
  }

  getPayments(): Observable<any> {
    return this.get('payments');
  }
}
