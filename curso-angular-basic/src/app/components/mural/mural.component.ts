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

  constructor(private cardService: CardService) { }

  ngOnInit(): void {
    this.cardService.getCards().subscribe(cards => {
      this.pensamentos = cards;
    });
  }

}
