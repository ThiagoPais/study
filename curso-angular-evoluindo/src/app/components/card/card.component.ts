import { Component, Input, OnInit } from '@angular/core';
import { ICard } from './ICard';
import { CardService } from 'src/app/services/card/card.service';

@Component({
  selector: 'app-card',
  templateUrl: './card.component.html',
  styleUrls: ['./card.component.css']
})
export class CardComponent implements OnInit {

  @Input()
  pensamento: ICard = {
    id: 0,
    conteudo: '',
    autoria: '',
    modelo: '',
    favorite: false
  }

  @Input()
  cardList: ICard[] = [];

  constructor(private readonly cardService: CardService) { }

  ngOnInit(): void {}

  cardSize(): string {
    if(this.pensamento.conteudo.length >= 256){
      return 'pensamento-g'
    }
    return 'pensamento-p'
  }

  favStatus(): string {
    return this.pensamento.favorite ? 'active' : 'inactive';
  }

  favoriteCard(pensamento: ICard): void {
    this.cardService.favoriteCard(pensamento).subscribe(() => {
      this.pensamento.favorite = !this.pensamento.favorite;
      if(!this.pensamento.favorite) {
        this.cardList.splice(this.cardList.indexOf(this.pensamento), 1);
      }
    });
  }
}