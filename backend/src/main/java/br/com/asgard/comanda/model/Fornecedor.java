package br.com.asgard.comanda.model;
import jakarta.persistence.*;
import lombok.*;
@Entity @Getter @Setter @NoArgsConstructor
public class Fornecedor { @Id @GeneratedValue(strategy=GenerationType.IDENTITY) public Long id; @Column(name="razao_social") public String razaoSocial;public String cnpj,telefone,email,status="ATIVO"; }
