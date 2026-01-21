import { Component, OnInit } from '@angular/core';
import { ICard } from '../card/ICard';
import { CardService } from 'src/app/services/card/card.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-edit-card',
  templateUrl: './edit-card.component.html',
  styleUrls: ['./edit-card.component.css']
})
export class EditCardComponent implements OnInit {

  pensamento: ICard = {
    id: 0,
    conteudo: '',
    autoria: '',
    modelo: '',
    favorite: false
  };

  constructor(
    private cardService: CardService,
    private route: ActivatedRoute,
    private router: Router
  ) { }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.cardService.getById(Number(id)).subscribe((pensamento: ICard) => {
        this.pensamento = pensamento;
      });
    }
  }

  editCard() {
    this.cardService.patchCard(this.pensamento).subscribe(() => {
      alert('Pensamento editado com sucesso!');
      this.router.navigate(['/mural']);
    });
  }

  cancel() {
    alert('Edição cancelada!');
    this.router.navigate(['/mural']);
  }
}
