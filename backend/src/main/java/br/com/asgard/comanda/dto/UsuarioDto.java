package br.com.asgard.comanda.dto;
import jakarta.validation.constraints.*;
public class UsuarioDto {
 public record Request(@NotBlank String nome,@Email String email,String senha,String telefone,String perfil,String status){}
 public record View(Long id,String nome,String email,String telefone,String perfil,String status){}
}
