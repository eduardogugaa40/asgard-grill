package br.com.asgard.comanda.service;
import br.com.asgard.comanda.dto.AuthDto.*;
import br.com.asgard.comanda.model.Usuario;
import br.com.asgard.comanda.repository.UsuarioRepository;
import io.jsonwebtoken.Jwts;
import java.time.*;
import java.util.Date;
import javax.crypto.SecretKey;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;
@Service
public class AuthService {
 private final UsuarioRepository users; private final PasswordEncoder encoder; private final SecretKey key;
 public AuthService(UsuarioRepository users,PasswordEncoder encoder,SecretKey key){this.users=users;this.encoder=encoder;this.key=key;}
 public Session register(Register r){
  if(users.findByEmailIgnoreCase(r.email()).isPresent()) throw new ResponseStatusException(HttpStatus.CONFLICT,"Email já cadastrado");
  Usuario u=new Usuario(); u.nome=r.nome();u.email=r.email().toLowerCase();u.senhaHash=encoder.encode(r.senha());u.telefone=r.telefone();u.endereco=r.endereco();u.perfil="CLIENTE";users.save(u);return session(u);
 }
 public Session login(Login r){Usuario u=users.findByEmailIgnoreCase(r.email()).orElseThrow(()->new ResponseStatusException(HttpStatus.UNAUTHORIZED,"Credenciais inválidas"));
  if(!"ATIVO".equals(u.status)||!encoder.matches(r.senha(),u.senhaHash)) throw new ResponseStatusException(HttpStatus.UNAUTHORIZED,"Credenciais inválidas");return session(u);
 }
 private Session session(Usuario u){String token=Jwts.builder().subject(u.id.toString()).claim("role",u.perfil).issuedAt(new Date()).expiration(Date.from(Instant.now().plus(Duration.ofHours(8)))).signWith(key).compact();return new Session(token,u.id,u.nome,u.perfil);}
}
