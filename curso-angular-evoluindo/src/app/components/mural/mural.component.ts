import { Component, OnInit } from '@angular/core';
import { ICard } from '../card/ICard';
import { CardService } from 'src/app/services/card/card.service';

@Component({
  selector: 'app-mural',
  templateUrl: './mural.component.html',
  styleUrls: ['./mural.component.css']
})
export class MuralComponent implements OnInit {

  pensamentos: ICard[] = [];
  currPage: number = 1;
  showingAll: boolean = false;
  filter: string = '';
  onlyFavorites: boolean = false;
  title: string = 'Meu Mural';

  constructor(private readonly cardService: CardService) { }

  ngOnInit(): void {
    this.searchThought();
  }

  loadMore() {
    this.cardService.getCards(++this.currPage, this.filter, this.onlyFavorites).subscribe(cards => {
      this.pensamentos.push(...cards);
      if (cards.length === 0) {
        this.showingAll = true;
      }
    });
  }

  searchThought() {
    this.currPage = 1;
    this.showingAll = false;
    this.cardService.getCards(this.currPage, this.filter, this.onlyFavorites).subscribe(cards => {
      this.pensamentos = cards;
      if (cards.length === 0) {
        this.showingAll = true;
      }
    });
  }

  allCards() {
    this.title = 'Meu Mural';
    this.onlyFavorites = false;
    this.currPage = 1;
    this.showingAll = false;
    this.searchThought();
  }
  
  favoriteCards() {
    this.title = 'Meus Favoritos';
    this.onlyFavorites = true;
    this.currPage = 1;
    this.showingAll = false;
    this.searchThought();
  }
}
