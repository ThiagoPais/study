import { Component, OnInit } from '@angular/core';
import { ICard } from '../card/ICard';
import { CardService } from 'src/app/services/card/card.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-create-card',
  templateUrl: './create-card.component.html',
  styleUrls: ['./create-card.component.css']
})
export class CreateCardComponent implements OnInit {

  pensamento: ICard = {
    conteudo: '',
    autoria: '',
    modelo: '',
  }

  constructor(
    private cardService: CardService,
    private router: Router
  ) { }

  ngOnInit(): void {
  }

  salvar(){
    this.cardService.postCard(this.pensamento).subscribe();
    alert('Pensamento salvo com sucesso!');
    this.router.navigate(['/mural']);
  }
  
  cancelar(){
    this.pensamento.conteudo = '';
    this.pensamento.autoria = '';
    this.pensamento.modelo = '';
    alert('Pensamento cancelado!');
    this.router.navigate(['/mural']);
  }
}
