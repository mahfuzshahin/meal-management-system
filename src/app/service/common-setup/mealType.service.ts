import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import {catchError, Observable, of} from "rxjs";
import {ToastrService} from "ngx-toastr";
import {environment} from "../../../environment/environment";
import {MealType} from "../../model/common-setup/mealType";
@Injectable({
  providedIn: 'root',
})
export class MealTypeService {
  constructor(private httpClient: HttpClient, private toastr: ToastrService) {}
  getMealType(){
    return this.httpClient.get(environment.api_url +'/meal/type').pipe(catchError((error: any, caught: Observable<any>): Observable<any> => {
      console.log(error)
      if(error.status === 404){
        this.toastr.warning(error.error.message !== null ? error.error.message: error.error.error);
      }else{
        this.toastr.error(error.error.message !== null ? error.error.message: error.error.error);
      }
      return of();
    }));
  }

  getMealTypeActive(){
    return this.httpClient.get(environment.api_url +'/meal/type/active').pipe(catchError((error: any, caught: Observable<any>): Observable<any> => {
      if(error.status === 404){
        this.toastr.warning(error.error.message !== null ? error.error.message: error.error.error);
      }else{
        this.toastr.error(error.error.message !== null ? error.error.message: error.error.error);
      }
      return of();
    }));
  }

  postMealType(mealType: MealType){
    const headers = { 'content-type': 'application/json'};
    const body=JSON.stringify(mealType);
    return this.httpClient.post(environment.api_url +'/meal/type', body,{'headers':headers}).pipe(catchError((error:any, caught:Observable<any>):Observable<any> =>{
      if(error.status === 406){
        this.toastr.warning(error.error.message !== null ? error.error.message: error.error.error);
      }else{
        this.toastr.error(error.error.message !== null ? error.error.message: error.error.error);
      }
      return of()
    }))
  }
  putMealType(mealType: MealType, id:any){
    const headers = {'content-type': 'application/json'};
    const body = JSON.stringify(mealType);
    return this.httpClient.put<any>(environment.api_url +'/meal/type?id='+id,body,{'headers':headers}).pipe(catchError((error:any, caught:Observable<any>):Observable<any> =>{
      if(error.status === 406){
        this.toastr.warning(error.error.message !== null ? error.error.message: error.error.error);
      }else{
        this.toastr.error(error.error.message !== null ? error.error.message: error.error.error);
      }
      return of();
    }))
  }
  deleteMealType(id:any){
    return this.httpClient.delete(
      environment.api_url +'/meal/type',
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
