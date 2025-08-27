import { Component, HostListener } from '@angular/core';

@Component({
  selector: 'app-menu',
  templateUrl: './menu.component.html',
  styleUrls: ['./menu.component.css']
})
export class MenuComponent {
  public um: number = 1;
  public dois: number = 2;
  public tres: number = 3;
  public quatro: number = 4;
  public cinco: number = 5;
  public seis: number = 6;
  public sete: number = 7;
  public oito: number = 8;
  public nove: number = 9;
  public zero: number = 0;

  entrada = "";
  acaboudecalcular = false;

  Numero(num: any) {
    if (this.acaboudecalcular) {
      if (!isNaN(Number(num))) {
        this.entrada = String(num);   // se for número, reinicia
      } else {
        this.entrada += String(num);  // se for operador, continua
      }
      this.acaboudecalcular = false;
    } else {
      this.entrada += String(num);
    }
  }

  calcular() {
    try {
      const expr = String(this.entrada).trim();
      if (/[\+\-\*\/]$/.test(expr)) return; // evita '=' com operador no fim
      this.entrada = String(eval(expr));
      this.acaboudecalcular = true;
    } catch (erro) {
      this.entrada = "Erro";
      this.acaboudecalcular = false;
    }
  }

  apagar() {
    this.entrada = this.entrada.slice(0, -1);
  }

  apagartudo() {
    this.entrada = "";
    this.acaboudecalcular = false;
  }

  // ---- tecla do teclado ----
  @HostListener('window:keydown', ['$event'])
  handleKeyboardEvent(event: KeyboardEvent) {
    const k = event.key;

    // números 0–9
    if (k >= '0' && k <= '9') {
      this.Numero(k);
      event.preventDefault();
      return;
    }

    // operadores
    if (k == '+' || k == '-' || k == '/' || k == '*') {
      this.Numero(k);
      event.preventDefault();
      return;
    }

    // ponto (aceita vírgula e converte)
    if (k === '.' || k === ',') {
      this.Numero('.');
      event.preventDefault();
      return;
    }

    // calcular
    if (k === 'Enter' || k === '=') {
      this.calcular();
      event.preventDefault();
      return;
    }

    // backspace
    if (k === 'Backspace') {
      this.apagar();
      event.preventDefault();
      return;
    }

    // limpar tudo
    if (k === 'Escape' || k.toLowerCase() === 'c') {
      this.apagartudo();
      event.preventDefault();
      return;
    }
  }
}