package br.com.asgard.comanda.controller;
import br.com.asgard.comanda.dto.ComandaDto.PratoView;
import br.com.asgard.comanda.service.CardapioService;
import org.springframework.data.domain.*;
import org.springframework.data.web.PageableDefault;
import org.springframework.web.bind.annotation.*;
@RestController @RequestMapping("/api/cardapio")
public class CardapioController {
 private final CardapioService service;public CardapioController(CardapioService service){this.service=service;}
 @GetMapping public Page<PratoView> listar(@RequestParam(required=false) Long categoria, @PageableDefault(size=12) Pageable page){return service.listar(categoria,page);}
 @GetMapping("/{id}") public PratoView detalhe(@PathVariable Long id){return service.detalhe(id);}
}
