import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, ChangeDetectorRef,  Component, inject, signal } from '@angular/core';
import { RouterModule } from '@angular/router';
import { count, interval, Observable, Observer, Subscriber } from 'rxjs';



@Component({
  imports: [RouterModule,CommonModule],
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.scss',
  changeDetection:ChangeDetectionStrategy.OnPush, 
}) // se usa estrategia OnPush (más eficiente, solo actualiza en ciertos casos)
export class App {
  contador$ = new Observable<number>((subscriber =>{
    let cont = 0;
    const contar = setInterval(()=>{
    cont= cont+1;
    subscriber.next(cont);
    console.log(cont);
    
    },1000);

    setTimeout(()=>{
      subscriber.complete();
    },3000);

    return()=>{
      clearInterval(contar);
      console.log("Intervalo eliminado");
      
    }

  }))
}