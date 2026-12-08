package br.com.asgard.comanda.repository;
import br.com.asgard.comanda.model.FornecedorProduto;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.*;
public interface FornecedorProdutoRepository extends JpaRepository<FornecedorProduto,Long> { List<FornecedorProduto> findByIngredienteIdOrderByPrecoAsc(Long id);List<FornecedorProduto> findByFornecedorId(Long id);Optional<FornecedorProduto> findByFornecedorIdAndIngredienteId(Long fornecedorId,Long ingredienteId); }
