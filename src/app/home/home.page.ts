import { Component } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  FormGroup,
  ValidationErrors,
  Validators,
} from '@angular/forms';

// Validador personalizado: la fecha no puede ser anterior a hoy.
// Recibe un control y devuelve null (válido) o un objeto con el error.
export function fechaNoPasada(control: AbstractControl): ValidationErrors |  null {
  if (!control.value) {
    return null; // si está vacío, de eso se encarga Validators.required
  }

  // El input type="date" entrega "YYYY-MM-DD"; se separa para crear la fecha en hora local
  const [anio, mes, dia] = control.value.split('-').map(Number);
  const fechaEvento = new Date(anio, mes - 1, dia);

  // "Hoy" a las 00:00 para comparar solo la fecha, sin la hora
  const hoy = new Date();
  hoy.setHours(0, 0, 0, 0);

  return fechaEvento < hoy ? { fechaPasada: true } : null;
}

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage {
  // Grupo de controles que representa todo el formulario
  eventoForm: FormGroup;

  constructor(private fb: FormBuilder) {
    // Cada campo: [valor inicial, [validadores]]
    this.eventoForm = this.fb.group({
      nombre: ['', Validators.required],
      lugar: ['', [Validators.required, Validators.minLength(5)]],
      fecha: ['', [Validators.required, fechaNoPasada]],
      capacidad: [null, [Validators.required, Validators.min(11)]], // mayor a 10
    });
  }

  // Getters para acceder cómodo a cada control desde el HTML
  get nombre() { return this.eventoForm.get('nombre')!; }
  get lugar() { return this.eventoForm.get('lugar')!; }
  get fecha() { return this.eventoForm.get('fecha')!; }
  get capacidad() { return this.eventoForm.get('capacidad')!; }

  // Se ejecuta al enviar el formulario
  crearEvento() {
    if (this.eventoForm.invalid) {
      this.eventoForm.markAllAsTouched(); // muestra todos los errores pendientes
      return;
    }
    console.log(this.eventoForm.value); // objeto con los datos del evento
  }
}
