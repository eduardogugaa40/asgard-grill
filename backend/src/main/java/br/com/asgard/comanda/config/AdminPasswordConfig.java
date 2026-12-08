package br.com.asgard.comanda.config;
import br.com.asgard.comanda.repository.UsuarioRepository;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.context.event.ApplicationReadyEvent;
import org.springframework.context.event.EventListener;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
@Component
public class AdminPasswordConfig {
 private final UsuarioRepository users;private final PasswordEncoder encoder;private final String password;
 public AdminPasswordConfig(UsuarioRepository users,PasswordEncoder encoder,@Value("${ADMIN_PASSWORD:}") String password){this.users=users;this.encoder=encoder;this.password=password;}
 @EventListener(ApplicationReadyEvent.class) public void setProductionPassword(){if(password.isBlank())return;users.findByEmailIgnoreCase("admin@email.com").ifPresent(u->{if(!encoder.matches(password,u.senhaHash)){u.senhaHash=encoder.encode(password);users.save(u);}});}
}
