package br.com.asgard.comanda.dto;
import jakarta.validation.constraints.*;
public class AuthDto {
 public record Login(@Email String email,@NotBlank String senha) {}
 public record Register(@NotBlank String nome,@Email String email,@Size(min=8) String senha,String telefone,@NotBlank String endereco) {}
 public record Session(String token,Long id,String nome,String perfil) {}
}
