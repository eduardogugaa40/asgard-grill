package br.com.asgard.comanda.repository;
import br.com.asgard.comanda.model.Fornecedor;
import org.springframework.data.jpa.repository.JpaRepository;
public interface FornecedorRepository extends JpaRepository<Fornecedor,Long> { boolean existsByCnpjAndIdNot(String cnpj,Long id); }
