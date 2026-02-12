import { Location } from '@angular/common';
import { Component, OnInit } from '@angular/core';

@Component({
  standalone:false,
  selector: 'app-change-password',
  templateUrl: './change-password.page.html',
  styleUrls: ['./change-password.page.scss'],
})
export class ChangePasswordPage implements OnInit {

  constructor(private location:Location) { }

  ngOnInit() {
  }

  goBack()
  {
     this.location.back();
  }

}
