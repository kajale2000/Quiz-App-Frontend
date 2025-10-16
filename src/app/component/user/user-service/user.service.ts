import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { UserstorageService } from '../../services/userstorage.service';

  const baseURL= 'http://localhost:8088/';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  constructor(private http :HttpClient,) { }

   getTest():Observable<any>{
      return this.http.get(baseURL +  `api/test`);
     }
    
    getTestQuestions(id:number):Observable<any>{
        return this.http.get(baseURL +  `api/test/${id}`);
     }

     submitTest(data:any):Observable<any>{
      return this.http.post(baseURL +  `api/test/submit-test`,data);
     } 

      getMyTestResult():Observable<any>{
      return this.http.get(baseURL +  `api/test/test-result/${UserstorageService.getUserId()}`);
     }
    
}
