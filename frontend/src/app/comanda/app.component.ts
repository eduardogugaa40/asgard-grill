import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink,RouterOutlet,Router } from '@angular/router';
import { AuthState,CartState } from './state';
@Component({selector:'app-root',standalone:true,imports:[CommonModule,RouterLink,RouterOutlet],template:`
<header class="topbar"><a class="brand" routerLink="/"><span class="crest">ᛟ</span><span><strong>ASGARD <em>GRILL</em></strong><small>DARK KITCHEN</small></span></a>
<nav><a routerLink="/menu">Cardápio</a><a routerLink="/cart">Carrinho <b class="count" *ngIf="cart.count">{{cart.count}}</b></a><a routerLink="/orders" *ngIf="auth.session?.perfil==='CLIENTE'">Meus pedidos</a><a routerLink="/admin" *ngIf="auth.session&&auth.session.perfil!=='CLIENTE'">Painel</a></nav>
<div class="account"><span *ngIf="auth.session">Olá, {{auth.session.nome.split(' ')[0]}}</span><a *ngIf="!auth.session" routerLink="/login" class="signin">Entrar</a><button *ngIf="auth.session" (click)="logout()" class="text-button">Sair</button></div></header>
<router-outlet></router-outlet>
<footer><span>ᛟ ASGARD GRILL</span><p>Hambúrgueres artesanais preparados sob demanda.</p><small>Comanda Digital · Projeto acadêmico</small></footer>`})
export class AppComponent { auth=inject(AuthState);cart=inject(CartState);router=inject(Router);logout(){this.auth.clear();this.router.navigate(['/']);} }
