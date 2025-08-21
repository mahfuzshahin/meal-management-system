import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import {catchError, Observable, of} from "rxjs";
import {ToastrService} from "ngx-toastr";
import {environment} from "../../../environment/environment";
import {Unit} from "../../model/common-setup/unit";
@Injectable({
  providedIn: 'root',
})
export class UnitService {
  constructor(private httpClient: HttpClient, private toastr: ToastrService) {}
  getUnit(){
    return this.httpClient.get(environment.api_url +'/unit').pipe(catchError((error: any, caught: Observable<any>): Observable<any> => {
      console.log(error)
      if(error.status === 404){
        this.toastr.warning(error.error.message !== null ? error.error.message: error.error.error);
      }else{
        this.toastr.error(error.error.message !== null ? error.error.message: error.error.error);
      }
      return of();
    }));
  }

  getUnitActive(){
    return this.httpClient.get(environment.api_url +'/unit/active').pipe(catchError((error: any, caught: Observable<any>): Observable<any> => {
      if(error.status === 404){
        this.toastr.warning(error.error.message !== null ? error.error.message: error.error.error);
      }else{
        this.toastr.error(error.error.message !== null ? error.error.message: error.error.error);
      }
      return of();
    }));
  }

  postUnit(unit: Unit){
    const headers = { 'content-type': 'application/json'};
    const body=JSON.stringify(unit);
    return this.httpClient.post(environment.api_url +'/unit', body,{'headers':headers}).pipe(catchError((error:any, caught:Observable<any>):Observable<any> =>{
      if(error.status === 406){
        this.toastr.warning(error.error.message !== null ? error.error.message: error.error.error);
      }else{
        this.toastr.error(error.error.message !== null ? error.error.message: error.error.error);
      }
      return of()
    }))
  }
  putUnit(unit: Unit, id:any){
    const headers = {'content-type': 'application/json'};
    const body = JSON.stringify(unit);
    return this.httpClient.put<any>(environment.api_url +'/unit?id='+id,body,{'headers':headers}).pipe(catchError((error:any, caught:Observable<any>):Observable<any> =>{
      if(error.status === 406){
        this.toastr.warning(error.error.message !== null ? error.error.message: error.error.error);
      }else{
        this.toastr.error(error.error.message !== null ? error.error.message: error.error.error);
      }
      return of();
    }))
  }
  deleteUnit(id:any){
    return this.httpClient.delete(
      environment.api_url +'/unit',
      {
        params: {
          id: id,
        },
      }
    ).pipe(catchError((error: any, caught: Observable<any>): Observable<any> => {
      if(error.status === 406){
        this.toastr.warning(error.error.message !== null ? error.error.message: error.error.error);
      }else{
        this.toastr.error(error.error.message !== null ? error.error.message: error.error.error);
      }
      return of();
    }));
  }
}
