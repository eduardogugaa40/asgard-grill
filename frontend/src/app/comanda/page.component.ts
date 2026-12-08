import { Component,OnInit,OnDestroy,inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule,ReactiveFormsModule,FormBuilder,Validators } from '@angular/forms';
import { ActivatedRoute,Router,RouterLink } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import { Api,AuthState,CartState,Dish,Order,Page,Session } from './state';
import Chart from 'chart.js/auto';

@Component({selector:'app-page',standalone:true,imports:[CommonModule,FormsModule,ReactiveFormsModule,RouterLink],templateUrl:'./page.component.html'})
export class PageComponent implements OnInit,OnDestroy {
 private route=inject(ActivatedRoute);private router=inject(Router);private api=inject(Api);private fb=inject(FormBuilder);
 auth=inject(AuthState);cart=inject(CartState);view='menu';busy=false;message='';error='';search='';category='Todos';dishes:Dish[]=[];selected:Dish|null=null;quantity=1;notes='';
 loginForm=this.fb.nonNullable.group({email:['',[Validators.required,Validators.email]],senha:['',Validators.required]});
 registerForm=this.fb.nonNullable.group({nome:['',Validators.required],email:['',[Validators.required,Validators.email]],senha:['',[Validators.required,Validators.minLength(8)]],telefone:[''],endereco:['',Validators.required]});
 orders:Order[]=[];adminOrders:Order[]=[];statusCycle=['RECEBIDO','CONFIRMADO','EM_PREPARO','PRONTO','SAIU_ENTREGA','FINALIZADO'];
 summary:any=null;topDishes:any[]=[];sales:any[]=[];private charts:Chart[]=[];
 categories:any[]=[];ingredients:any[]=[];suppliers:any[]=[];purchases:any[]=[];stockAlerts:any[]=[];menuItems:any[]=[];
 users:any[]=[];movements:any[]=[];quotation:any[]=[];prices:any[]=[];quoteIngredientId=0;editingCategoryId:number|null=null;editingIngredientId:number|null=null;editingSupplierId:number|null=null;editingUserId:number|null=null;
 purchaseItems:{ingredienteId:number;quantidade:number;precoUnitario:number}[]=[{ingredienteId:0,quantidade:1,precoUnitario:0}];
 userForm=this.fb.nonNullable.group({nome:['',Validators.required],email:['',[Validators.required,Validators.email]],senha:[''],telefone:[''],perfil:['COZINHEIRO'],status:['ATIVO']});
 categoryForm=this.fb.nonNullable.group({nome:['',Validators.required],descricao:['']});
 ingredientForm=this.fb.nonNullable.group({nome:['',Validators.required],sku:['',Validators.required],unidadePadrao:['G'],estoqueMinimo:[0],custoUnitario:[0]});
 dishForm=this.fb.nonNullable.group({categoriaId:[0],nome:['',Validators.required],descricao:[''],fotoUrl:[''],precoVenda:[0],tempoPreparoMin:[20],modoPreparo:[''],rendimento:[1],status:['INATIVO']});
 recipeRows:{ingredienteId:number;quantidade:number;unidade:string;fatorCorrecao:number}[]=[];editingDishId:number|null=null;cost:any=null;
 supplierForm=this.fb.nonNullable.group({razaoSocial:['',Validators.required],cnpj:['',Validators.required],telefone:[''],email:['']});
 productForm=this.fb.nonNullable.group({fornecedorId:[0],ingredienteId:[0],preco:[0],unidadeVenda:['G']});
 purchaseForm=this.fb.nonNullable.group({fornecedorId:[0],ingredienteId:[0],quantidade:[1],precoUnitario:[0]});
 receiveData:{[id:number]:{lote:string;validade:string}}={};
 stockForm=this.fb.nonNullable.group({ingredienteId:[0],quantidade:[1],motivo:['AJUSTE_ENTRADA']});
 orderPage=0;orderTotalPages=0;showLoginPassword=false;checkoutAddress=localStorage.getItem('asgard.address')||'';
 async ngOnInit(){this.view=this.route.snapshot.data['view']||'menu';await this.load();}
 get categoriesOnMenu(){return ['Todos',...new Set(this.dishes.map(x=>x.categoria))];}
 get visibleDishes(){return this.dishes.filter(x=>(this.category==='Todos'||x.categoria===this.category)&&(!this.search||`${x.nome} ${x.descricao}`.toLowerCase().includes(this.search.toLowerCase())));}
 get cartItems(){return this.cart.items;}
 get cartTotal(){return this.cart.total;}
 get activeOrders(){return this.orders.filter(x=>!['FINALIZADO','CANCELADO'].includes(x.status));}
 async load(){this.busy=true;this.error='';try{
  if(this.view==='menu'){const p=await firstValueFrom(this.api.get<Page<Dish>>('/api/cardapio?size=100'));this.dishes=p.content;}
  if(this.view==='orders'){const p=await firstValueFrom(this.api.get<Page<Order>>('/api/pedidos/meus?size=100&sort=createdAt,desc'));this.orders=p.content;}
  if(this.view==='admin'){await this.loadAdminOrders();}
  if(this.view==='dashboard'){const [summary,top,sales]=await Promise.all([firstValueFrom(this.api.get<any>('/api/admin/dashboard/resumo')),firstValueFrom(this.api.get<any[]>('/api/admin/dashboard/top-pratos')),firstValueFrom(this.api.get<any[]>('/api/admin/dashboard/vendas'))]);this.summary=summary;this.topDishes=top;this.sales=sales;setTimeout(()=>this.drawCharts(),0);}
  if(this.view==='manage'){const [c,p,i]=await Promise.all([firstValueFrom(this.api.get<Page<any>>('/api/admin/categorias?size=100')),firstValueFrom(this.api.get<Page<any>>('/api/admin/pratos?size=100')),firstValueFrom(this.api.get<Page<any>>('/api/admin/ingredientes?size=100'))]);this.categories=c.content;this.menuItems=p.content;this.ingredients=i.content;}
  if(this.view==='stock'){const [i,a,m]=await Promise.all([firstValueFrom(this.api.get<Page<any>>('/api/admin/estoque/saldo?size=100')),firstValueFrom(this.api.get<Page<any>>('/api/admin/estoque/alertas?size=100')),firstValueFrom(this.api.get<Page<any>>('/api/admin/estoque/movimentacoes?size=30'))]);this.ingredients=i.content;this.stockAlerts=a.content;this.movements=m.content;}
  if(this.view==='suppliers'){const [f,i]=await Promise.all([firstValueFrom(this.api.get<Page<any>>('/api/admin/fornecedores?size=100')),firstValueFrom(this.api.get<Page<any>>('/api/admin/ingredientes?size=100'))]);this.suppliers=f.content;this.ingredients=i.content;}
  if(this.view==='purchases'){const [c,f,i]=await Promise.all([firstValueFrom(this.api.get<Page<any>>('/api/admin/compras?size=100')),firstValueFrom(this.api.get<Page<any>>('/api/admin/fornecedores?size=100')),firstValueFrom(this.api.get<Page<any>>('/api/admin/ingredientes?size=100'))]);this.purchases=c.content;this.suppliers=f.content;this.ingredients=i.content;for(const purchase of this.purchases)for(const item of purchase.itens)this.receiveData[item.ingredienteId]??={lote:'',validade:''};}
  if(this.view==='users'){const p=await firstValueFrom(this.api.get<Page<any>>('/api/admin/usuarios?size=100'));this.users=p.content;}
 }catch(e){this.fail(e);}finally{this.busy=false;}}
 async loadAdminOrders(){const p=await firstValueFrom(this.api.get<Page<Order>>(`/api/admin/pedidos?page=${this.orderPage}&size=20&sort=createdAt,desc`));this.adminOrders=p.content;this.orderTotalPages=p.totalPages;}
 selectDish(d:Dish){this.selected=d;this.quantity=1;this.notes='';}
 addCart(){if(!this.selected)return;this.cart.add(this.selected,this.quantity,this.notes);this.selected=null;this.success('Adicionado ao carrinho');}
 async login(){if(this.loginForm.invalid)return;await this.run(async()=>{const s=await firstValueFrom(this.api.post<Session>('/api/auth/login',this.loginForm.getRawValue()));this.auth.set(s);await this.router.navigate([s.perfil==='CLIENTE'?(this.cart.count?'/cart':'/orders'):'/admin']);});}
 async register(){if(this.registerForm.invalid)return;await this.run(async()=>{const s=await firstValueFrom(this.api.post<Session>('/api/auth/register',this.registerForm.getRawValue()));this.auth.set(s);this.updateAddress(this.registerForm.getRawValue().endereco);await this.router.navigate(['/cart']);});}
 async checkout(){if(!this.cart.count)return;if(!this.auth.session){await this.router.navigate(['/login']);return;}if(!this.checkoutAddress.trim()){this.error='Informe o endereço de entrega.';return;}await this.run(async()=>{await firstValueFrom(this.api.post('/api/pedidos',{itens:this.cart.items.map(x=>({pratoId:x.dish.id,quantidade:x.quantity,observacoes:x.notes})),enderecoEntrega:this.checkoutAddress}));this.cart.clear();this.success('Pedido enviado à cozinha');await this.router.navigate(['/orders']);});}
 updateAddress(value:string){this.checkoutAddress=value;localStorage.setItem('asgard.address',value);}
 async changeStatus(o:Order,status:string){await this.run(async()=>{await firstValueFrom(this.api.patch(`/api/admin/pedidos/${o.id}/status`,{status}));await this.loadAdminOrders();this.success('Status atualizado');});}
 async cancel(o:Order){const motivo=prompt('Motivo do cancelamento:');if(!motivo?.trim())return;await this.run(async()=>{await firstValueFrom(this.api.patch(`/api/admin/pedidos/${o.id}/cancelar`,{motivo}));await this.loadAdminOrders();});}
 nextStatus(o:Order){const idx=this.statusCycle.indexOf(o.status);return idx>=0&&idx<this.statusCycle.length-1?this.statusCycle[idx+1]:null;}
 async saveCategory(){if(this.categoryForm.invalid)return;await this.run(async()=>{const id=this.editingCategoryId;await firstValueFrom(id?this.api.put(`/api/admin/categorias/${id}`,this.categoryForm.getRawValue()):this.api.post('/api/admin/categorias',this.categoryForm.getRawValue()));this.editingCategoryId=null;this.categoryForm.reset();await this.load();this.success('Categoria salva');});}
 editCategory(c:any){this.editingCategoryId=c.id;this.categoryForm.patchValue(c);}
 async deactivateCategory(c:any){await this.run(async()=>{await firstValueFrom(this.api.delete(`/api/admin/categorias/${c.id}`));await this.load();});}
 async saveIngredient(){if(this.ingredientForm.invalid)return;await this.run(async()=>{const id=this.editingIngredientId;await firstValueFrom(id?this.api.put(`/api/admin/ingredientes/${id}`,this.ingredientForm.getRawValue()):this.api.post('/api/admin/ingredientes',this.ingredientForm.getRawValue()));this.editingIngredientId=null;this.ingredientForm.reset({unidadePadrao:'G',estoqueMinimo:0,custoUnitario:0});await this.load();this.success('Ingrediente salvo');});}
 editIngredient(i:any){this.editingIngredientId=i.id;this.ingredientForm.patchValue(i);}
 async deactivateIngredient(i:any){await this.run(async()=>{await firstValueFrom(this.api.delete(`/api/admin/ingredientes/${i.id}`));await this.load();});}
 async saveDish(){if(this.dishForm.invalid)return;const data=this.dishForm.getRawValue();await this.run(async()=>{const path=this.editingDishId?`/api/admin/pratos/${this.editingDishId}`:'/api/admin/pratos';const dish:any=await firstValueFrom(this.editingDishId?this.api.put(path,{...data,status:'INATIVO'}):this.api.post(path,{...data,status:'INATIVO'}));if(this.recipeRows.length)await firstValueFrom(this.api.put(`/api/admin/pratos/${dish.id}/ficha`,{itens:this.recipeRows}));if(data.status==='ATIVO')await firstValueFrom(this.api.put(`/api/admin/pratos/${dish.id}`,{...data,status:'ATIVO'}));this.editingDishId=null;this.recipeRows=[];this.dishForm.reset({categoriaId:0,precoVenda:0,tempoPreparoMin:20,rendimento:1,status:'INATIVO'});await this.load();this.success('Prato salvo');});}
 editDish(d:any){this.editingDishId=d.id;this.dishForm.patchValue(d);this.api.get<any[]>(`/api/admin/pratos/${d.id}/ficha`).subscribe({next:rows=>this.recipeRows=rows.map(r=>({ingredienteId:r.ingredienteId,quantidade:r.quantidade,unidade:r.unidade,fatorCorrecao:r.fatorCorrecao})),error:e=>this.fail(e)});this.api.get(`/api/admin/pratos/${d.id}/custo`).subscribe({next:c=>this.cost=c});}
 addRecipeRow(){this.recipeRows.push({ingredienteId:this.ingredients[0]?.id||0,quantidade:1,unidade:'G',fatorCorrecao:1});}
 async deactivateDish(d:any){await this.run(async()=>{await firstValueFrom(this.api.delete(`/api/admin/pratos/${d.id}`));await this.load();});}
 async saveSupplier(){if(this.supplierForm.invalid)return;await this.run(async()=>{const id=this.editingSupplierId;await firstValueFrom(id?this.api.put(`/api/admin/fornecedores/${id}`,this.supplierForm.getRawValue()):this.api.post('/api/admin/fornecedores',this.supplierForm.getRawValue()));this.editingSupplierId=null;this.supplierForm.reset();await this.load();this.success('Fornecedor salvo');});}
 editSupplier(f:any){this.editingSupplierId=f.id;this.supplierForm.patchValue(f);}
 async deactivateSupplier(f:any){await this.run(async()=>{await firstValueFrom(this.api.delete(`/api/admin/fornecedores/${f.id}`));await this.load();});}
 async loadQuotation(){if(!this.quoteIngredientId)return;await this.run(async()=>{[this.quotation,this.prices]=await Promise.all([firstValueFrom(this.api.get<any[]>(`/api/admin/cotacao/${this.quoteIngredientId}`)),firstValueFrom(this.api.get<any[]>(`/api/admin/precos/${this.quoteIngredientId}`))]);});}
 async saveProduct(){const f=this.productForm.getRawValue();await this.run(async()=>{await firstValueFrom(this.api.post(`/api/admin/fornecedores/${f.fornecedorId}/produtos`,f));this.success('Produto vinculado');});}
 async savePurchase(){const f=this.purchaseForm.getRawValue();await this.run(async()=>{await firstValueFrom(this.api.post('/api/admin/compras',{fornecedorId:f.fornecedorId,itens:this.purchaseItems}));this.purchaseItems=[{ingredienteId:0,quantidade:1,precoUnitario:0}];await this.load();this.success('Compra criada');});}
 async saveUser(){if(this.userForm.invalid)return;await this.run(async()=>{const id=this.editingUserId;await firstValueFrom(id?this.api.put(`/api/admin/usuarios/${id}`,this.userForm.getRawValue()):this.api.post('/api/admin/usuarios',this.userForm.getRawValue()));this.editingUserId=null;this.userForm.reset({nome:'',email:'',senha:'',telefone:'',perfil:'COZINHEIRO',status:'ATIVO'});await this.load();this.success('Usuário salvo');});}
 editUser(u:any){this.editingUserId=u.id;this.userForm.patchValue({...u,senha:''});}
 async deactivateUser(u:any){await this.run(async()=>{await firstValueFrom(this.api.delete(`/api/admin/usuarios/${u.id}`));await this.load();});}
 async sendPurchase(c:any){await this.run(async()=>{await firstValueFrom(this.api.patch(`/api/admin/compras/${c.id}/enviar`,{}));await this.load();});}
 async receivePurchase(c:any){const itens=c.itens.map((i:any)=>({ingredienteId:i.ingredienteId,lote:this.receiveData[i.ingredienteId]?.lote||'',validade:this.receiveData[i.ingredienteId]?.validade||''}));await this.run(async()=>{await firstValueFrom(this.api.post(`/api/admin/compras/${c.id}/receber`,{itens}));await this.load();this.success('Estoque atualizado');});}
 async stockMove(){const f=this.stockForm.getRawValue();await this.run(async()=>{await firstValueFrom(this.api.post('/api/admin/estoque/movimentacao',f));await this.load();this.success('Movimentação registrada');});}
 private async run(fn:()=>Promise<void>){this.busy=true;this.error='';try{await fn();}catch(e){this.fail(e);}finally{this.busy=false;}}
 private fail(e:any){this.error=e?.error?.detail||e?.error?.message||e?.message||'Não foi possível concluir a operação.';}
 private success(t:string){this.message=t;setTimeout(()=>this.message='',4000);}
 money(n:number){return Number(n||0).toLocaleString('pt-BR',{style:'currency',currency:'BRL'});}
 private drawCharts(){this.charts.forEach(c=>c.destroy());this.charts=[];const bar=document.getElementById('top-chart') as HTMLCanvasElement|null;const line=document.getElementById('sales-chart') as HTMLCanvasElement|null;
  if(bar)this.charts.push(new Chart(bar,{type:'bar',data:{labels:this.topDishes.map(x=>x.nome),datasets:[{label:'Unidades vendidas',data:this.topDishes.map(x=>x.quantidade),backgroundColor:'#f97316'}]},options:{responsive:true,plugins:{legend:{display:false}}}}));
  if(line)this.charts.push(new Chart(line,{type:'line',data:{labels:this.sales.map(x=>x.dia),datasets:[{label:'Faturamento',data:this.sales.map(x=>x.faturamento),borderColor:'#f97316',backgroundColor:'#f9731640',fill:true,tension:.3}]},options:{responsive:true}}));}
 ngOnDestroy(){this.charts.forEach(c=>c.destroy());}
}
