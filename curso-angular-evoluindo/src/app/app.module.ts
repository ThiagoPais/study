import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HeaderComponent } from './components/header/header.component';
import { FooterComponent } from './components/footer/footer.component';
import { CreateCardComponent } from './components/create-card/create-card.component';
import { MuralComponent } from './components/mural/mural.component';
import { CardComponent } from './components/card/card.component';
import { HttpClientModule } from '@angular/common/http';
import { DeleteCardComponent } from './components/delete-card/delete-card.component';
import { EditCardComponent } from './components/edit-card/edit-card.component';
import { LoadMoreButtonComponent } from './components/mural/load-more-button/load-more-button.component';

@NgModule({
  declarations: [
    AppComponent,
    HeaderComponent,
    FooterComponent,
    CreateCardComponent,
    MuralComponent,
    CardComponent,
    DeleteCardComponent,
    EditCardComponent,
    LoadMoreButtonComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    HttpClientModule,
    ReactiveFormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
