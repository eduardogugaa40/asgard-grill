import { Routes, CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { AuthState } from './state';
import { PageComponent } from './page.component';
const authGuard:CanActivateFn=()=>{const auth=inject(AuthState);return auth.session?true:inject(Router).createUrlTree(['/login']);};
const roleGuard:CanActivateFn=()=>{const auth=inject(AuthState);return auth.session&&['ADMIN','GERENTE','COZINHEIRO'].includes(auth.session.perfil)?true:inject(Router).createUrlTree(['/']);};
const adminGuard:CanActivateFn=()=>{const auth=inject(AuthState);return auth.session&&['ADMIN','GERENTE'].includes(auth.session.perfil)?true:inject(Router).createUrlTree(['/']);};
const ownerGuard:CanActivateFn=()=>inject(AuthState).session?.perfil==='ADMIN'?true:inject(Router).createUrlTree(['/admin']);
export const routes:Routes=[
 {path:'',component:PageComponent,data:{view:'menu'}},{path:'menu',component:PageComponent,data:{view:'menu'}},
 {path:'cart',component:PageComponent,data:{view:'cart'}},{path:'login',component:PageComponent,data:{view:'login'}},{path:'register',component:PageComponent,data:{view:'register'}},
 {path:'orders',component:PageComponent,canActivate:[authGuard],data:{view:'orders'}},
 {path:'admin',component:PageComponent,canActivate:[roleGuard],data:{view:'admin'}},
 {path:'admin/dashboard',component:PageComponent,canActivate:[adminGuard],data:{view:'dashboard'}},
 {path:'admin/menu',component:PageComponent,canActivate:[adminGuard],data:{view:'manage'}},
 {path:'admin/stock',component:PageComponent,canActivate:[adminGuard],data:{view:'stock'}},
 {path:'admin/suppliers',component:PageComponent,canActivate:[adminGuard],data:{view:'suppliers'}},
 {path:'admin/purchases',component:PageComponent,canActivate:[adminGuard],data:{view:'purchases'}},
 {path:'admin/users',component:PageComponent,canActivate:[ownerGuard],data:{view:'users'}},
 {path:'**',redirectTo:''}
];
