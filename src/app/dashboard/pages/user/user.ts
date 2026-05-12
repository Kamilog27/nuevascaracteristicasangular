import { Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { User } from '@interfaces/req-response';
import { Usersservice } from '@services/users.service';
import { Title } from '@shared/title/title';
import { switchMap } from 'rxjs';

@Component({
  selector: 'app-user',
  imports: [Title],
  template: `
  <app-title [title]="titleLabel()"></app-title>
  @if(user()){
    <section>
      <img [srcset]="user()!.avatar" 
      [alt]="user()!.first_name"  >

      <div>
        <h3>
          {{user()?.first_name}} {{user()?.last_name}}
        </h3>
        <p>
          {{user()?.email}}
        </p>
      </div>

    </section>
  }@else {
    <p>Cargando información</p>
  }
  `,
})
export default class UserComponent {

  private route  = inject(ActivatedRoute);
  public userService = inject(Usersservice);
  // public user = signal<User | undefined >(undefined);


  public user = toSignal(
    this.route.params.pipe(
      switchMap( ({id}) => this.userService.getUserById(id) )
    )
  )
  titleLabel = computed(()=>{
   if(this.user()){
    return `Información del usuario: ${this.user()?.first_name}${this.user()?.last_name}`
   }
   return 'Información del usuario'
  })

  // constructor(){
  //   console.log(this.route.params.subscribe(params=>{
  //     console.log(params);
  //   }));
  // }

}
