package br.com.asgard.comanda.config;

import br.com.asgard.comanda.repository.UsuarioRepository;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;
import jakarta.servlet.*;
import jakarta.servlet.http.*;
import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.util.List;
import javax.crypto.SecretKey;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.*;
import org.springframework.http.HttpMethod;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.web.cors.*;

@Configuration @EnableMethodSecurity
public class SecurityConfig {
 @Bean SecretKey jwtKey(@Value("${app.jwt.secret}") String secret) {
  if(secret.getBytes(StandardCharsets.UTF_8).length<32) throw new IllegalArgumentException("JWT_SECRET deve ter pelo menos 32 bytes");
  return Keys.hmacShaKeyFor(secret.getBytes(StandardCharsets.UTF_8));
 }
 @Bean PasswordEncoder passwordEncoder(){ return new BCryptPasswordEncoder(); }
 @Bean UserDetailsService userDetailsService(){return username->{throw new UsernameNotFoundException("Use autenticação JWT");};}
 @Bean CorsConfigurationSource cors(@Value("${app.cors.origin}") String origin) {
  CorsConfiguration c=new CorsConfiguration(); c.setAllowedOrigins(List.of(origin,"http://localhost:4200")); c.setAllowedMethods(List.of("GET","POST","PUT","PATCH","DELETE","OPTIONS")); c.setAllowedHeaders(List.of("Authorization","Content-Type"));
  UrlBasedCorsConfigurationSource s=new UrlBasedCorsConfigurationSource(); s.registerCorsConfiguration("/**",c); return s;
 }
 @Bean SecurityFilterChain filterChain(HttpSecurity http,JwtFilter jwt,@org.springframework.beans.factory.annotation.Qualifier("cors") CorsConfigurationSource corsSource) throws Exception {
  return http.csrf(c->c.disable()).cors(c->c.configurationSource(corsSource)).sessionManagement(s->s.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
   .authorizeHttpRequests(a->a.requestMatchers("/api/auth/**","/swagger-ui/**","/swagger-ui.html","/v3/api-docs/**").permitAll()
   .requestMatchers(HttpMethod.GET,"/api/cardapio/**").permitAll().anyRequest().authenticated())
   .addFilterBefore(jwt,UsernamePasswordAuthenticationFilter.class).build();
 }
 @Bean JwtFilter jwtFilter(SecretKey key,UsuarioRepository users){return new JwtFilter(key,users);}
 public static class JwtFilter extends org.springframework.web.filter.OncePerRequestFilter {
  private final SecretKey key; private final UsuarioRepository users;
  JwtFilter(SecretKey key,UsuarioRepository users){this.key=key;this.users=users;}
  @Override protected void doFilterInternal(HttpServletRequest req,HttpServletResponse res,FilterChain chain) throws ServletException,IOException {
   String h=req.getHeader("Authorization");
   if(h!=null&&h.startsWith("Bearer ")) try {
    Long id=Long.valueOf(Jwts.parser().verifyWith(key).build().parseSignedClaims(h.substring(7)).getPayload().getSubject());
    users.findById(id).filter(u->"ATIVO".equals(u.status)).ifPresent(u->SecurityContextHolder.getContext().setAuthentication(new UsernamePasswordAuthenticationToken(u,null,List.of(new SimpleGrantedAuthority("ROLE_"+u.perfil)))));
   } catch(Exception ignored) { SecurityContextHolder.clearContext(); }
   chain.doFilter(req,res);
  }
 }
}
