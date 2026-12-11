import { Injectable } from "@angular/core";
import { HttpClient, HttpHeaders, HttpResponse} from "@angular/common/http";
import { Observable } from "rxjs";
import { AccidentTypes } from "../interfaces/report";
import { ApiResponse } from "../interfaces/apiResponse";

@Injectable({providedIn: 'root'})
export class ReportsService {

   private apiURL = 'http://localhost:5101/api';

   constructor(private http: HttpClient) {}

   retrieveReports(): Observable<any>{
       const headers = new HttpHeaders({
            'Content-Type': 'application/json'
        })

       return this.http.get(this.apiURL + "/reports/get", {headers, observe: 'response'}); 

   }
   

   aggregatedReports_2(): Observable<any>{
       const headers = new HttpHeaders({
            'Content-Type': 'application/json'
        })

      return this.http.get(this.apiURL + '/reports/summaryreports-2', {headers, observe: 'response'}); 
   }

    getAccidentTypes(): Observable<ApiResponse<AccidentTypes[]>>{
       const headers = new HttpHeaders({
            'Content-Type': 'application/json'
        })

      return this.http.get<ApiResponse<AccidentTypes[]>>(this.apiURL + '/reports/accident-types', {headers}); 
   }  


}