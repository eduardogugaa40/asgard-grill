package br.com.asgard.comanda.service;
import br.com.asgard.comanda.dto.AdminDto.*;
import br.com.asgard.comanda.model.*;
import br.com.asgard.comanda.repository.*;
import java.math.*;
import java.util.*;
import org.springframework.data.domain.*;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;
@Service
public class AdminService {
 private final CategoriaRepository categorias;private final PratoRepository pratos;private final IngredienteRepository ingredientes;private final FichaTecnicaItemRepository fichas;private final EstoqueMovimentacaoRepository movimentos;
 public AdminService(CategoriaRepository c,PratoRepository p,IngredienteRepository i,FichaTecnicaItemRepository f,EstoqueMovimentacaoRepository m){categorias=c;pratos=p;ingredientes=i;fichas=f;movimentos=m;}
 public Page<CategoriaView> categorias(Pageable p){return categorias.findAll(p).map(this::view);} public Page<PratoView> pratos(Pageable p){return pratos.findAll(p).map(this::view);}public Page<IngredienteView> ingredientes(Pageable p){return ingredientes.findAll(p).map(this::view);}
 public CategoriaView categoria(Long id,CategoriaRequest r){Categoria c=id==null?new Categoria():categorias.findById(id).orElseThrow();c.nome=r.nome();c.descricao=r.descricao();if(r.status()!=null)c.status=r.status();return view(categorias.save(c));}
 public void desativarCategoria(Long id){Categoria c=categorias.findById(id).orElseThrow();c.status="INATIVO";categorias.save(c);}
 public PratoView prato(Long id,PratoRequest r){Prato p=id==null?new Prato():pratos.findById(id).orElseThrow();p.categoria=categorias.findById(r.categoriaId()).orElseThrow();p.nome=r.nome();p.descricao=r.descricao();p.fotoUrl=r.fotoUrl();p.precoVenda=r.precoVenda();p.tempoPreparoMin=r.tempoPreparoMin();p.modoPreparo=r.modoPreparo();p.rendimento=r.rendimento();if(r.status()!=null){if("ATIVO".equals(r.status())&&(p.id==null||fichas.findByPratoId(p.id).isEmpty()))throw new ResponseStatusException(HttpStatus.UNPROCESSABLE_ENTITY,"Prato precisa de ficha técnica");p.status=r.status();}return view(pratos.save(p));}
 public void desativarPrato(Long id){Prato p=pratos.findById(id).orElseThrow();p.status="INATIVO";pratos.save(p);}
 public IngredienteView ingrediente(Long id,IngredienteRequest r){Ingrediente i=id==null?new Ingrediente():ingredientes.findById(id).orElseThrow();i.nome=r.nome();i.sku=r.sku();i.unidadePadrao=r.unidadePadrao();i.estoqueMinimo=r.estoqueMinimo();i.custoUnitario=r.custoUnitario();if(i.saldo==null)i.saldo=BigDecimal.ZERO;if(r.status()!=null)i.status=r.status();return view(ingredientes.save(i));}
 public void desativarIngrediente(Long id){Ingrediente i=ingredientes.findById(id).orElseThrow();i.status="INATIVO";ingredientes.save(i);}
 @Transactional public List<FichaView> ficha(Long pratoId,FichaRequest r){Prato p=pratos.findById(pratoId).orElseThrow();fichas.deleteAll(fichas.findByPratoId(pratoId));List<FichaTecnicaItem> list=new ArrayList<>();for(FichaItem item:r.itens()){FichaTecnicaItem f=new FichaTecnicaItem();f.prato=p;f.ingrediente=ingredientes.findById(item.ingredienteId()).orElseThrow();f.quantidade=item.quantidade();f.unidade=item.unidade();f.fatorCorrecao=item.fatorCorrecao();list.add(f);}return fichas.saveAll(list).stream().map(this::view).toList();}
 public List<FichaView> ficha(Long pratoId){return fichas.findByPratoId(pratoId).stream().map(this::view).toList();}
 public CustoView custo(Long pratoId){Prato p=pratos.findById(pratoId).orElseThrow();BigDecimal custo=fichas.findByPratoId(pratoId).stream().map(f->f.quantidade.multiply(f.fatorCorrecao).multiply(f.ingrediente.custoUnitario)).reduce(BigDecimal.ZERO,BigDecimal::add).divide(BigDecimal.valueOf(p.rendimento),2,RoundingMode.HALF_UP);BigDecimal fc=custo.multiply(BigDecimal.valueOf(100)).divide(p.precoVenda,2,RoundingMode.HALF_UP);return new CustoView(custo,fc,fc.compareTo(BigDecimal.valueOf(35))>0?"Food cost acima de 35%":null);}
 public Page<IngredienteView> alertas(Pageable page){return ingredientes.findAlerts(page).map(this::view);}
 public Page<MovimentoView> movimentos(Long ingredienteId,Pageable page){Page<EstoqueMovimentacao> p=ingredienteId==null?movimentos.findAll(page):movimentos.findByIngredienteId(ingredienteId,page);return p.map(m->new MovimentoView(m.id,m.ingrediente.id,m.ingrediente.nome,m.tipo,m.quantidade,m.motivo,m.pedido==null?null:m.pedido.id,m.compra==null?null:m.compra.id,m.usuario==null?null:m.usuario.id,m.lote,m.validade,m.createdAt));}
 @Transactional public void movimento(MovimentoRequest r,Usuario u){Ingrediente i=ingredientes.findById(r.ingredienteId()).orElseThrow();if(r.quantidade().signum()<=0)throw new ResponseStatusException(HttpStatus.BAD_REQUEST,"Quantidade inválida");boolean entrada="AJUSTE_ENTRADA".equals(r.motivo());if(!entrada&&!List.of("DESPERDICIO","VENCIMENTO","QUEBRA","USO_INTERNO").contains(r.motivo()))throw new ResponseStatusException(HttpStatus.BAD_REQUEST,"Motivo inválido");if(!entrada&&i.saldo.compareTo(r.quantidade())<0)throw new ResponseStatusException(HttpStatus.UNPROCESSABLE_ENTITY,"Estoque insuficiente");i.saldo=i.saldo.add(r.quantidade().multiply(BigDecimal.valueOf(entrada?1:-1)));ingredientes.save(i);EstoqueMovimentacao m=new EstoqueMovimentacao();m.ingrediente=i;m.tipo=entrada?"ENTRADA":"SAIDA";m.quantidade=r.quantidade();m.motivo=r.motivo();m.usuario=u;movimentos.save(m);}
 private CategoriaView view(Categoria c){return new CategoriaView(c.id,c.nome,c.descricao,c.status);}
 private PratoView view(Prato p){return new PratoView(p.id,p.categoria.id,p.nome,p.descricao,p.fotoUrl,p.precoVenda,p.tempoPreparoMin,p.modoPreparo,p.rendimento,p.status);}
 private IngredienteView view(Ingrediente i){return new IngredienteView(i.id,i.nome,i.sku,i.unidadePadrao,i.estoqueMinimo,i.custoUnitario,i.saldo,i.status);}
 private FichaView view(FichaTecnicaItem f){return new FichaView(f.id,f.ingrediente.id,f.ingrediente.nome,f.quantidade,f.unidade,f.fatorCorrecao);}
}
