package br.com.asgard.comanda.controller;
import br.com.asgard.comanda.dto.AdminDto.*;
import br.com.asgard.comanda.model.*;
import br.com.asgard.comanda.service.AdminService;
import jakarta.validation.Valid;
import java.util.List;
import org.springframework.data.domain.*;
import org.springframework.data.web.PageableDefault;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
@RestController @RequestMapping("/api/admin") @PreAuthorize("hasAnyRole('ADMIN','GERENTE')")
public class AdminController {
 private final AdminService s;public AdminController(AdminService s){this.s=s;}
 @GetMapping("/categorias") public Page<CategoriaView> categorias(@PageableDefault Pageable p){return s.categorias(p);} @PostMapping("/categorias") public CategoriaView categoria(@Valid @RequestBody CategoriaRequest r){return s.categoria(null,r);} @PutMapping("/categorias/{id}") public CategoriaView categoria(@PathVariable Long id,@Valid @RequestBody CategoriaRequest r){return s.categoria(id,r);} @DeleteMapping("/categorias/{id}") public void desativarCategoria(@PathVariable Long id){s.desativarCategoria(id);}
 @GetMapping("/pratos") public Page<PratoView> pratos(@PageableDefault Pageable p){return s.pratos(p);} @PostMapping("/pratos") public PratoView prato(@Valid @RequestBody PratoRequest r){return s.prato(null,r);} @PutMapping("/pratos/{id}") public PratoView prato(@PathVariable Long id,@Valid @RequestBody PratoRequest r){return s.prato(id,r);} @DeleteMapping("/pratos/{id}") public void desativarPrato(@PathVariable Long id){s.desativarPrato(id);}
 @GetMapping("/ingredientes") public Page<IngredienteView> ingredientes(@PageableDefault Pageable p){return s.ingredientes(p);} @PostMapping("/ingredientes") public IngredienteView ingrediente(@Valid @RequestBody IngredienteRequest r){return s.ingrediente(null,r);} @PutMapping("/ingredientes/{id}") public IngredienteView ingrediente(@PathVariable Long id,@Valid @RequestBody IngredienteRequest r){return s.ingrediente(id,r);} @DeleteMapping("/ingredientes/{id}") public void desativarIngrediente(@PathVariable Long id){s.desativarIngrediente(id);}
 @GetMapping("/pratos/{id}/ficha") public List<FichaView> ficha(@PathVariable Long id){return s.ficha(id);} @PostMapping("/pratos/{id}/ficha") public List<FichaView> ficha(@PathVariable Long id,@Valid @RequestBody FichaRequest r){return s.ficha(id,r);} @PutMapping("/pratos/{id}/ficha") public List<FichaView> editarFicha(@PathVariable Long id,@Valid @RequestBody FichaRequest r){return s.ficha(id,r);} @GetMapping("/pratos/{id}/custo") public CustoView custo(@PathVariable Long id){return s.custo(id);}
 @GetMapping("/estoque/saldo") public Page<IngredienteView> saldo(@PageableDefault Pageable p){return s.ingredientes(p);} @PostMapping("/estoque/movimentacao") public void movimento(@Valid @RequestBody MovimentoRequest r,@AuthenticationPrincipal Usuario u){s.movimento(r,u);}
 @GetMapping("/estoque/alertas") public Page<IngredienteView> alertas(@PageableDefault Pageable p){return s.alertas(p);}
 @GetMapping("/estoque/movimentacoes") public Page<MovimentoView> movimentos(@RequestParam(required=false) Long ingredienteId,@PageableDefault(size=20,sort="createdAt",direction=Sort.Direction.DESC) Pageable p){return s.movimentos(ingredienteId,p);}
}

