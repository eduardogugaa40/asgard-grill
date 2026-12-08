package br.com.asgard.comanda.controller;
import br.com.asgard.comanda.dto.UsuarioDto.*;
import br.com.asgard.comanda.service.UsuarioService;
import jakarta.validation.Valid;
import org.springframework.data.domain.*;
import org.springframework.data.web.PageableDefault;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
@RestController @RequestMapping("/api/admin/usuarios") @PreAuthorize("hasRole('ADMIN')")
public class UsuarioController {
 private final UsuarioService s;public UsuarioController(UsuarioService s){this.s=s;}
 @GetMapping public Page<View> listar(@PageableDefault(size=20) Pageable p){return s.listar(p);}
 @PostMapping public View criar(@Valid @RequestBody Request r){return s.salvar(null,r);}
 @PutMapping("/{id}") public View editar(@PathVariable Long id,@Valid @RequestBody Request r){return s.salvar(id,r);}
 @DeleteMapping("/{id}") public void desativar(@PathVariable Long id){s.desativar(id);}
}
