import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { IAPIResponse } from '../components/model/interface/apiResponse';
import { ILogin } from '../components/model/interface/login';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  apiUrl:string = 'API URL GOES HERE'; //API POST method URL goes here
  constructor(private http: HttpClient) { } //to make HTTP requests
  
  //API Call method
  authenticateUser(obj: ILogin): Observable<IAPIResponse> {
    return this.http.post<IAPIResponse>(this.apiUrl, obj);
  }
}
