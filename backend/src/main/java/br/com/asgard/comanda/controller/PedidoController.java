package br.com.asgard.comanda.controller;
import br.com.asgard.comanda.dto.ComandaDto.*;
import br.com.asgard.comanda.model.Usuario;
import br.com.asgard.comanda.service.PedidoService;
import jakarta.validation.Valid;
import org.springframework.data.domain.*;
import org.springframework.data.web.PageableDefault;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
@RestController
public class PedidoController {
 private final PedidoService service;public PedidoController(PedidoService s){service=s;}
 @PostMapping("/api/pedidos") @PreAuthorize("hasRole('CLIENTE')") public PedidoView criar(@AuthenticationPrincipal Usuario u,@Valid @RequestBody PedidoRequest r){return service.criar(u.id,r);}
 @GetMapping("/api/pedidos/meus") @PreAuthorize("hasRole('CLIENTE')") public Page<PedidoView> meus(@AuthenticationPrincipal Usuario u,@PageableDefault(size=10,sort="createdAt",direction=Sort.Direction.DESC) Pageable page){return service.meus(u.id,page);}
 @GetMapping("/api/pedidos/{id}/status") public PedidoView detalhe(@PathVariable Long id,@AuthenticationPrincipal Usuario u){return service.detalhe(id,u);}
 @GetMapping("/api/admin/pedidos") @PreAuthorize("hasAnyRole('ADMIN','GERENTE','COZINHEIRO')") public Page<PedidoView> todos(@PageableDefault(size=20,sort="createdAt",direction=Sort.Direction.DESC) Pageable page){return service.todos(page);}
 @PatchMapping("/api/admin/pedidos/{id}/status") @PreAuthorize("hasAnyRole('ADMIN','GERENTE','COZINHEIRO')") public PedidoView status(@PathVariable Long id,@Valid @RequestBody StatusRequest r,@AuthenticationPrincipal Usuario u){return service.status(id,r.status(),u);}
 @PatchMapping("/api/admin/pedidos/{id}/cancelar") @PreAuthorize("hasAnyRole('ADMIN','GERENTE')") public PedidoView cancelar(@PathVariable Long id,@Valid @RequestBody CancelRequest r,@AuthenticationPrincipal Usuario u){return service.cancelar(id,r.motivo(),u);}
 @PatchMapping("/api/pedidos/{id}/cancelar") @PreAuthorize("hasRole('CLIENTE')") public PedidoView cancelarMeu(@PathVariable Long id,@Valid @RequestBody CancelRequest r,@AuthenticationPrincipal Usuario u){return service.cancelar(id,r.motivo(),u);}
}
