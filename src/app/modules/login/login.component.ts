import { Component } from '@angular/core';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {

  constructor(

  ) {

  }

  ngOnInit(): void {

  }


  saludo(){
   // alert('Hola Kristal')
    console.log('Entraste al login ')
  }
}
