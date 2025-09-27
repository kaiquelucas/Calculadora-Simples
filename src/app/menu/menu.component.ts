import { Component, HostListener } from '@angular/core';

@Component({
  selector: 'app-menu',
  templateUrl: './menu.component.html',
  styleUrls: ['./menu.component.css']
})
export class MenuComponent {
  public um = 1;
  public dois = 2;
  public tres = 3;
  public quatro = 4;
  public cinco = 5;
  public seis = 6;
  public sete = 7;
  public oito = 8;
  public nove = 9;
  public zero = 0;

  entrada = '';
  acaboudecalcular = false;

  Numero(num: string | number) {
    const s = String(num);
    const isOp = /[+\-*/]/.test(s);

    if (this.acaboudecalcular) {

      this.entrada = isOp ? this.entrada + s : s;
      this.acaboudecalcular = false;
      return;
    }

    
    if (isOp && /[+\-*/]$/.test(this.entrada)) {
      this.entrada = this.entrada.slice(0, -1) + s;
    } else {
      this.entrada += s;
    }
  }

  calcular() {
  try {
    // normaliza e valida a expressão
    const expr = this.entrada.trim().replace(/,/g, '.');
    if (!expr) return;
    if (/[\+\-\*\/.]$/.test(expr)) return;
    const result = Function(`"use strict"; return (${expr})`)();


    if (!Number.isFinite(result) || Number.isNaN(result)) {
      this.entrada = 'Não é possível dividir por zero';
      this.acaboudecalcular = false;
      return;
    }

    this.entrada = String(result);
    this.acaboudecalcular = true;
  } catch {
    this.entrada = 'Erro';
    this.acaboudecalcular = false;
  }
}

  apagar() {
    this.entrada = this.entrada.slice(0, -1);
  }

  apagartudo() {
    this.entrada = '';
    this.acaboudecalcular = false;
  }

  @HostListener('window:keydown', ['$event'])
  handleKeyboardEvent(event: KeyboardEvent) {
    const k = event.key;

    if (k >= '0' && k <= '9') {
      this.Numero(k);
      event.preventDefault();
      return;
    } else if (k === '+' || k === '-' || k === '/' || k === '*') {
      this.Numero(k);
      event.preventDefault();
      return;
    } else if (k === '.' || k === ',') {
      this.Numero('.');
      event.preventDefault();
      return;
    } else if (k === 'Enter' || k === '=') {
      this.calcular();
      event.preventDefault();
      return;
    } else if (k === 'Backspace') {
      this.apagar();
      event.preventDefault();
      return;
    } else if (k === 'Escape' || k.toLowerCase() === 'c') {
      this.apagartudo();
      event.preventDefault();
      return;
    }
  }
}