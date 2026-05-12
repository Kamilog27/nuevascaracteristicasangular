import { HttpClient, HttpHeaders } from '@angular/common/http';
import { computed, inject, Injectable, signal } from '@angular/core';
import { User, UserResponse, UsersResponse } from '@interfaces/req-response';
import { delay, map } from 'rxjs';

interface State{
  users:User[];
  loading:boolean;
}
const headers = new HttpHeaders({
  'x-api-key': 'free_user_3DdBQekr0CquY00h2oT2hgk4wln',
  'Content-Type': 'application/json'
});
@Injectable({
  providedIn: 'root',
})
export class Usersservice {

  private http = inject(HttpClient);

  #state = signal<State>({
    loading:true,
    users:[]
  })

  public users = computed(()=>this.#state().users);
  public loading = computed(()=>this.#state().loading);

  constructor(){
    this.http.get<UsersResponse>('https://reqres.in/api/users',{headers})
    .pipe(delay(1500))
      .subscribe(res=>{
        this.#state.set({
          loading:false,
          users:res.data,
        })
      })
  }
  getUserById(id:string){
     return this.http.get<UserResponse>(`https://reqres.in/api/users/${id}`,{headers})
    .pipe(delay(1500),
      map(resp=>resp.data)
    )
     
  }
}
