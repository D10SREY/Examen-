import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular/lazy';
// ReactiveFormsModule habilita FormGroup, FormControl y formGroup/formControlName en el HTML
import { ReactiveFormsModule } from '@angular/forms';
import { HomePage } from './home.page';

import { HomePageRoutingModule } from './home-routing.module';


@NgModule({
  imports: [
    CommonModule,
    ReactiveFormsModule, // formularios reactivos (reemplaza a FormsModule)
    IonicModule,         // componentes ion-*
    HomePageRoutingModule
  ],
  declarations: [HomePage] // la página pertenece a este módulo (NgModule clásico)
})
export class HomePageModule {}
