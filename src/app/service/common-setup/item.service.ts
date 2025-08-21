import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import {catchError, Observable, of} from "rxjs";
import {ToastrService} from "ngx-toastr";
import {environment} from "../../../environment/environment";
import {Item} from "../../model/common-setup/item";
@Injectable({
  providedIn: 'root',
})
export class ItemService {
  constructor(private httpClient: HttpClient, private toastr: ToastrService) {}
  getItem(){
    return this.httpClient.get(environment.api_url +'/item').pipe(catchError((error: any, caught: Observable<any>): Observable<any> => {
      console.log(error)
      if(error.status === 404){
        this.toastr.warning(error.error.message !== null ? error.error.message: error.error.error);
      }else{
        this.toastr.error(error.error.message !== null ? error.error.message: error.error.error);
      }
      return of();
    }));
  }

  getAddressTypeActive(){
    return this.httpClient.get(environment.api_url +'/item/active').pipe(catchError((error: any, caught: Observable<any>): Observable<any> => {
      if(error.status === 404){
        this.toastr.warning(error.error.message !== null ? error.error.message: error.error.error);
      }else{
        this.toastr.error(error.error.message !== null ? error.error.message: error.error.error);
      }
      return of();
    }));
  }

  postItem(item: Item){
    const headers = { 'content-type': 'application/json'};
    const body=JSON.stringify(item);
    return this.httpClient.post(environment.api_url +'/item', body,{'headers':headers}).pipe(catchError((error:any, caught:Observable<any>):Observable<any> =>{
      if(error.status === 406){
        this.toastr.warning(error.error.message !== null ? error.error.message: error.error.error);
      }else{
        this.toastr.error(error.error.message !== null ? error.error.message: error.error.error);
      }
      return of()
    }))
  }
  putItem(item: Item, id:any){
    const headers = {'content-type': 'application/json'};
    const body = JSON.stringify(item);
    return this.httpClient.put<any>(environment.api_url +'/item?id='+id,body,{'headers':headers}).pipe(catchError((error:any, caught:Observable<any>):Observable<any> =>{
      if(error.status === 406){
        this.toastr.warning(error.error.message !== null ? error.error.message: error.error.error);
      }else{
        this.toastr.error(error.error.message !== null ? error.error.message: error.error.error);
      }
      return of();
    }))
  }
  deleteItem(id:any){
    return this.httpClient.delete(
      environment.api_url +'/item',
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
