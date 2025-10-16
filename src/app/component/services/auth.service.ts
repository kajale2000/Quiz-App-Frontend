import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

const baseURL='http://localhost:8088/';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor(private http:HttpClient) {

   }

   register(data):Observable<any>{
    return this.http.post(baseURL + `api/auth/sign-up`,data, { observe: 'response' });
    }

    login(data):Observable<any>{
    return this.http.post(baseURL + `api/auth/sign-in`,data, { observe: 'response' });
    }
}
