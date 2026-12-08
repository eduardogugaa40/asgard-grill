package br.com.asgard.comanda.service;
import br.com.asgard.comanda.dto.ComandaDto.PratoView;
import br.com.asgard.comanda.model.Prato;
import br.com.asgard.comanda.repository.PratoRepository;
import org.springframework.data.domain.*;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;
@Service
public class CardapioService {
 private final PratoRepository pratos; public CardapioService(PratoRepository pratos){this.pratos=pratos;}
 public Page<PratoView> listar(Long categoria,Pageable page){return (categoria==null?pratos.findByStatus("ATIVO",page):pratos.findByStatusAndCategoriaId("ATIVO",categoria,page)).map(this::view);}
 public PratoView detalhe(Long id){Prato p=pratos.findById(id).filter(x->"ATIVO".equals(x.status)).orElseThrow(()->new ResponseStatusException(HttpStatus.NOT_FOUND,"Prato não encontrado"));return view(p);}
 private PratoView view(Prato p){return new PratoView(p.id,p.nome,p.descricao,p.fotoUrl,p.precoVenda,p.tempoPreparoMin,p.categoria.id,p.categoria.nome);}
}
