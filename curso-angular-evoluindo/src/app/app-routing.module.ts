import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MuralComponent } from './components/mural/mural.component';
import { CreateCardComponent } from './components/create-card/create-card.component';
import { DeleteCardComponent } from './components/delete-card/delete-card.component';
import { EditCardComponent } from './components/edit-card/edit-card.component';

const routes: Routes = [
  { path: '', redirectTo: '/mural', pathMatch: 'full' },
  { path: 'mural', component: MuralComponent },
  { path: 'create-card', component: CreateCardComponent },
  { path: 'delete-card/:id', component: DeleteCardComponent },
  { path: 'edit-card/:id', component: EditCardComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
