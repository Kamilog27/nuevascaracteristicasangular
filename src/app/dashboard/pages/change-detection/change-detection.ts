import { JsonPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { Title } from '@shared/title/title';


@Component({
  selector: 'app-change-detection',
  imports: [Title,JsonPipe],
  changeDetection:ChangeDetectionStrategy.OnPush,
  template: `
  <app-title [title]="currentFramework()"></app-title>
  <pre> {{frameworkasSignal() | json}} </pre>
  <pre> {{frameworkAsProperty | json}} </pre>

  `,
  styles:``
})
export default class ChangeDetection {


  public currentFramework = computed(()=>`Change detection - ${this.frameworkasSignal().name}`)

  public frameworkasSignal = signal({
    name:'Angular',
    releaseDate:2016,
  })
  public frameworkAsProperty = {
    name:'Angular',
    releaseDate:2016,
  }

  constructor(){
    setTimeout(() => {

      // this.frameworkAsProperty.name='React';
      this.frameworkasSignal.update(value=>({
        ...value,
        name:'React'
      }))

      console.log('Hecho')

    }, 3000);
  }
}
