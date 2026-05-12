import { NgClass } from '@angular/common';
import { Component, Input } from '@angular/core';


@Component({
  selector: 'app-heavy-loaders-slow',
  imports: [NgClass],
  template:`
 <section [ngClass]="['w-full h-[600px]',cssClass]">
  Heavy Loader Slow
 </section>
  `
})
export class HeavyLoadersSlow {
 @Input({required:true})cssClass!:string;
  constructor(){
  const start = Date.now();
  while(Date.now() - start<3000){

  }
  }

}
