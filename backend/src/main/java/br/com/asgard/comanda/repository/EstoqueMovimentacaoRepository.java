package br.com.asgard.comanda.repository;
import br.com.asgard.comanda.model.EstoqueMovimentacao;
import org.springframework.data.jpa.repository.JpaRepository;
public interface EstoqueMovimentacaoRepository extends JpaRepository<EstoqueMovimentacao,Long> { org.springframework.data.domain.Page<EstoqueMovimentacao> findByIngredienteId(Long id,org.springframework.data.domain.Pageable page); }
