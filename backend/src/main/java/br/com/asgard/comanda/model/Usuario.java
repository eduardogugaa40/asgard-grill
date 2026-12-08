package br.com.asgard.comanda.model;
import jakarta.persistence.*;
import lombok.*;
@Entity @Table(name="usuario") @Getter @Setter @NoArgsConstructor
public class Usuario {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) public Long id;
 public String nome,email;
 @Column(name="senha_hash") public String senhaHash;
 public String perfil,telefone,endereco,status="ATIVO";
}
