package br.com.asgard.comanda.controller;
import br.com.asgard.comanda.dto.CompraDto.*;
import br.com.asgard.comanda.model.Usuario;
import br.com.asgard.comanda.service.CompraService;
import jakarta.validation.Valid;
import java.util.List;
import org.springframework.data.domain.*;
import org.springframework.data.web.PageableDefault;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
@RestController @RequestMapping("/api/admin") @PreAuthorize("hasAnyRole('ADMIN','GERENTE')")
public class CompraController {
 private final CompraService s;public CompraController(CompraService s){this.s=s;}
 @GetMapping("/fornecedores") public Page<FornecedorView> fornecedores(@PageableDefault(size=20) Pageable p){return s.fornecedores(p);}
 @PostMapping("/fornecedores") public FornecedorView fornecedor(@Valid @RequestBody FornecedorRequest r){return s.fornecedor(null,r);}
 @PutMapping("/fornecedores/{id}") public FornecedorView fornecedor(@PathVariable Long id,@Valid @RequestBody FornecedorRequest r){return s.fornecedor(id,r);}
 @DeleteMapping("/fornecedores/{id}") public void desativar(@PathVariable Long id){s.desativarFornecedor(id);}
 @GetMapping("/fornecedores/{id}/produtos") public List<ProdutoView> catalogo(@PathVariable Long id){return s.catalogo(id);}
 @PostMapping("/fornecedores/{id}/produtos") public ProdutoView produto(@PathVariable Long id,@Valid @RequestBody ProdutoRequest r){return s.produto(id,r);}
 @GetMapping("/cotacao/{ingredienteId}") public List<ProdutoView> cotacao(@PathVariable Long ingredienteId){return s.cotacao(ingredienteId);}
 @GetMapping("/precos/{ingredienteId}") public List<PrecoView> historico(@PathVariable Long ingredienteId){return s.precos(ingredienteId);}
 @GetMapping("/compras") public Page<CompraView> compras(@PageableDefault(size=20,sort="createdAt",direction=Sort.Direction.DESC) Pageable p){return s.compras(p);}
 @PostMapping("/compras") public CompraView criar(@Valid @RequestBody CompraRequest r,@AuthenticationPrincipal Usuario u){return s.criar(r,u);}
 @PatchMapping("/compras/{id}/enviar") public CompraView enviar(@PathVariable Long id){return s.enviar(id);}
 @PostMapping("/compras/{id}/receber") public CompraView receber(@PathVariable Long id,@Valid @RequestBody ReceberRequest r,@AuthenticationPrincipal Usuario u){return s.receber(id,r,u);}
}
