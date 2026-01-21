import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { CardService } from 'src/app/services/card/card.service';

@Component({
  selector: 'app-create-card',
  templateUrl: './create-card.component.html',
  styleUrls: ['./create-card.component.css']
})
export class CreateCardComponent implements OnInit {

  form!: FormGroup

  contentValidator = Validators.compose([
    Validators.required,
    Validators.minLength(3),
    Validators.maxLength(500),
    Validators.pattern(/(.|\s)*\S(.|\s)*/)
  ]);

  authorValidator = Validators.compose([
    Validators.required,
    Validators.minLength(3),
    Validators.maxLength(50),
    Validators.pattern(/(.|\s)*\S(.|\s)*/)
  ]);

  constructor(
    private readonly cardService: CardService,
    private readonly router: Router,
    private readonly formBuilder: FormBuilder
  ) { }

  ngOnInit(): void {
    this.form = this.formBuilder.group({
      conteudo: ['', this.contentValidator],
      autoria: ['', this.authorValidator],
      modelo: ['', [Validators.required]]
    });
  }

  enableButton(): string {
    return this.form.valid ? 'button' : 'disabled__button';
  }

  save() {
    console.log(this.form.get);
    if (this.form.valid) {
      this.cardService.postCard(this.form.value).subscribe();
      alert('Pensamento salvo com sucesso!');
      this.router.navigate(['/mural']);
    }
  }

  cancelar() {
    this.form.reset();
    alert('Pensamento cancelado!');
    this.router.navigate(['/mural']);
  }
}
