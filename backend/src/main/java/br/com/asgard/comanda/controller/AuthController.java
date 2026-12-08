package br.com.asgard.comanda.controller;
import br.com.asgard.comanda.dto.AuthDto.*;
import br.com.asgard.comanda.service.AuthService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;
@RestController @RequestMapping("/api/auth")
public class AuthController { private final AuthService auth; public AuthController(AuthService auth){this.auth=auth;} @PostMapping("/login") public Session login(@Valid @RequestBody Login r){return auth.login(r);} @PostMapping("/register") public Session register(@Valid @RequestBody Register r){return auth.register(r);} }
