import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpResponse} from "@angular/common/http";
import { Observable } from "rxjs";
import { ReferencePlans } from '../interfaces/sop';
import { ApiResponse } from "../interfaces/apiResponse";

@Injectable({
  providedIn: 'root'
})
export class SopService 
{

  private apiURL = 'http://localhost:5101/api';

  constructor(private http: HttpClient) {}

  retrieveSOP() : Observable<ApiResponse<any>> 
  {

      const headers = new HttpHeaders({
            'Content-Type': 'application/json'
      });

      return this.http.get<ApiResponse<any>>(this.apiURL + "/sop-maintenance/get?type=1", {headers});
  }

  retrieveSOPEdit(id:number) : Observable<ApiResponse<any>> 
  {

      const headers = new HttpHeaders({
            'Content-Type': 'application/json'
      });

      return this.http.get<ApiResponse<any>>(this.apiURL + `/sop-maintenance/get?type=2&id=${id}`, {headers});
  }

  sopUpdate(data: any) : Observable<ApiResponse<any>>
  {
      const headers = new HttpHeaders({
            'Content-Type': 'application/json'
      });

      return this.http.put<ApiResponse<any>>(this.apiURL + `/sop-maintenance/put`, data, {headers});
  }
}
