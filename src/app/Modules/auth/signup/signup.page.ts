import { Location } from '@angular/common';
import { Component, OnInit } from '@angular/core';

@Component({
  standalone:false,
  selector: 'app-signup',
  templateUrl: './signup.page.html',
  styleUrls: ['./signup.page.scss'],
})
export class SignupPage implements OnInit {

  constructor(private location:Location) { }

  ngOnInit() {
  }

  

}
