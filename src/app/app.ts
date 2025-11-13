import { Component, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {

  ngOnInit(): void {

  }

  ABC(){
    console.log("Hello Ashish!!!")
    alert("Hello Ashish")
    for(let i=0;i<10;i++){
      console.log(`${i} SANDEEP`)
      if(i==4){
        console.log("ASHISH CONDITION")
        // break;
        continue;
      }
    }
    console.log("Bhaiya yaar break mil gya loop bahar aa gya hu")
  }

}
