import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';


  const baseURL= 'http://localhost:8088/';

@Injectable({
  providedIn: 'root'
})
export class AdminService {

  constructor(private http :HttpClient, ) { }

  createTest(testDTO):Observable<any>{
    return this.http.post(baseURL +  `api/test`,testDTO);
   }

   getTest():Observable<any>{
    return this.http.get(baseURL +  `api/test`);
   }

    addQuestionInTest(qestionDTO):Observable<any>{
    return this.http.post(baseURL +  `api/test/question`,qestionDTO);
   }

    getTestQuestions(id:number):Observable<any>{
    return this.http.get(baseURL +  `api/test/${id}`);
   }

   getTestResult():Observable<any>{
    return this.http.get(baseURL +  `api/test/test-result`);
   }
}
