import { Component, OnInit } from '@angular/core';
import { ICard } from '../card/ICard';
import { CardService } from 'src/app/services/card/card.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-delete-card',
  templateUrl: './delete-card.component.html',
  styleUrls: ['./delete-card.component.css']
})
export class DeleteCardComponent implements OnInit {

  pensamento: ICard = {
    id: 0,
    conteudo: '',
    autoria: '',
    modelo: '',
    favorite: false
  }

  constructor(
    private cardService: CardService,
    private router: Router,
    private route: ActivatedRoute
  ) { }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    this.cardService.getById(Number(id)).subscribe((pensamento: ICard) => {
      this.pensamento = pensamento;
    });
  }

  deleteCard(): void {
    if(this.pensamento.id){
      this.cardService.deleteCard(this.pensamento.id).subscribe(() => {
        console.log(`Pensamento ${this.pensamento.id} deletado com sucesso`);
        this.router.navigate(['/mural']);
      });
    }
  }

  cancel(): void {
    console.log('Cancelado');
    this.router.navigate(['/mural']);
  }

}
