package br.com.asgard.comanda.model;
import jakarta.persistence.*;
import lombok.*;
@Entity @Getter @Setter @NoArgsConstructor
public class Categoria { @Id @GeneratedValue(strategy=GenerationType.IDENTITY) public Long id; public String nome,descricao,status="ATIVO"; }
