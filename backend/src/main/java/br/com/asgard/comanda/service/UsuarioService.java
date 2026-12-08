package br.com.asgard.comanda.service;
import br.com.asgard.comanda.dto.UsuarioDto.*;
import br.com.asgard.comanda.model.Usuario;
import br.com.asgard.comanda.repository.UsuarioRepository;
import java.util.List;
import org.springframework.data.domain.*;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;
@Service
public class UsuarioService {
 private final UsuarioRepository repo;private final PasswordEncoder encoder;
 public UsuarioService(UsuarioRepository r,PasswordEncoder e){repo=r;encoder=e;}
 public Page<View> listar(Pageable p){return repo.findAll(p).map(this::view);}
 public View salvar(Long id,Request r){if(!List.of("GERENTE","COZINHEIRO").contains(r.perfil()))throw new ResponseStatusException(HttpStatus.BAD_REQUEST,"Perfil interno inválido");Usuario u=id==null?new Usuario():repo.findById(id).orElseThrow();if(id==null&&(r.senha()==null||r.senha().length()<8))throw new ResponseStatusException(HttpStatus.BAD_REQUEST,"Senha mínima: 8 caracteres");repo.findByEmailIgnoreCase(r.email()).filter(existing->!existing.id.equals(id)).ifPresent(x->{throw new ResponseStatusException(HttpStatus.CONFLICT,"Email já cadastrado");});u.nome=r.nome();u.email=r.email().toLowerCase();u.telefone=r.telefone();u.perfil=r.perfil();if(r.senha()!=null&&!r.senha().isBlank())u.senhaHash=encoder.encode(r.senha());if(r.status()!=null)u.status=r.status();return view(repo.save(u));}
 public void desativar(Long id){Usuario u=repo.findById(id).orElseThrow();if("ADMIN".equals(u.perfil))throw new ResponseStatusException(HttpStatus.BAD_REQUEST,"Admin não pode ser desativado aqui");u.status="INATIVO";repo.save(u);}
 private View view(Usuario u){return new View(u.id,u.nome,u.email,u.telefone,u.perfil,u.status);}
}
