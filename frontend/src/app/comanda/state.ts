import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { Router } from '@angular/router';
import { BehaviorSubject, Observable, catchError, throwError } from 'rxjs';
import { environment } from '../../environments/environment';

export interface Dish { id:number;nome:string;descricao:string;fotoUrl:string;precoVenda:number;tempoPreparoMin:number;categoriaId:number;categoria:string }
export interface CartLine { dish:Dish;quantity:number;notes:string }
export interface Session { token:string;id:number;nome:string;perfil:'CLIENTE'|'ADMIN'|'GERENTE'|'COZINHEIRO' }
export interface Page<T> { content:T[];totalElements:number;totalPages:number;number:number }
export interface Order { id:number;status:string;valorTotal:number;enderecoEntrega:string;createdAt:string;itens:{prato:string;quantidade:number;precoUnitario:number;observacoes:string}[] }
@Injectable({providedIn:'root'}) export class AuthState {
 private subject=new BehaviorSubject<Session|null>(this.restore()); session$=this.subject.asObservable();
 get session(){return this.subject.value;} get token(){return this.session?.token||'';}
 private restore():Session|null{try{return JSON.parse(localStorage.getItem('asgard.session')||'null');}catch{return null;}}
 set(s:Session){localStorage.setItem('asgard.session',JSON.stringify(s));this.subject.next(s);}
 clear(){localStorage.removeItem('asgard.session');this.subject.next(null);}
}
@Injectable({providedIn:'root'}) export class CartState {
 private subject=new BehaviorSubject<CartLine[]>(this.restore());items$=this.subject.asObservable();
 get items(){return this.subject.value;}get total(){return this.items.reduce((n,x)=>n+x.dish.precoVenda*x.quantity,0);}get count(){return this.items.reduce((n,x)=>n+x.quantity,0);}
 private restore():CartLine[]{try{return JSON.parse(localStorage.getItem('asgard.cart')||'[]');}catch{return [];}}
 private save(lines:CartLine[]){localStorage.setItem('asgard.cart',JSON.stringify(lines));this.subject.next(lines);}
 add(dish:Dish,quantity=1,notes=''){const items=[...this.items];const found=items.find(x=>x.dish.id===dish.id&&x.notes===notes);if(found)found.quantity+=quantity;else items.push({dish,quantity,notes});this.save(items);}
 quantity(index:number,value:number){const items=[...this.items];if(value<=0)items.splice(index,1);else items[index]={...items[index],quantity:value};this.save(items);}
 clear(){this.save([]);}
}
@Injectable({providedIn:'root'}) export class Api {
 private http=inject(HttpClient);private base=environment.apiBase;
 get<T>(path:string):Observable<T>{return this.http.get<T>(this.base+path);}
 post<T>(path:string,body:unknown):Observable<T>{return this.http.post<T>(this.base+path,body);}
 put<T>(path:string,body:unknown):Observable<T>{return this.http.put<T>(this.base+path,body);}
 patch<T>(path:string,body:unknown):Observable<T>{return this.http.patch<T>(this.base+path,body);}
 delete<T>(path:string):Observable<T>{return this.http.delete<T>(this.base+path);}
}
export const authInterceptor:HttpInterceptorFn=(req,next)=>{
 const auth=inject(AuthState);const router=inject(Router);
 const request=auth.token?req.clone({setHeaders:{Authorization:`Bearer ${auth.token}`}}):req;
 return next(request).pipe(catchError((error:HttpErrorResponse)=>{if(error.status===401&&auth.token){auth.clear();router.navigate(['/login']);}return throwError(()=>error);}));
};
