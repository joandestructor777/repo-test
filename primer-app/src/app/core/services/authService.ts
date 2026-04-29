import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AuthService {

  private httpUrl = "http://localhost:5162/api/User"; 
  constructor(private http : HttpClient){}
  LoginRequest(data : { UserName: string, Password: string}): Observable<any>{
    return this.http.post(this.httpUrl, data)
  }

  login(token: string){
    localStorage.setItem('token', token);
  }
  logout(){
    localStorage.removeItem('token');
  }
  isLoggedIn(): boolean{
    return !!localStorage.getItem('token');
  }
}
