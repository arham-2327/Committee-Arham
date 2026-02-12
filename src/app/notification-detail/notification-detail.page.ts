import { Location } from '@angular/common';
import { Component, OnInit } from '@angular/core';

@Component({
  standalone:false,
  selector: 'app-notification-detail',
  templateUrl: './notification-detail.page.html',
  styleUrls: ['./notification-detail.page.scss'],
})
export class NotificationDetailPage implements OnInit {

  constructor(private location:Location) { }

  ngOnInit() {
  }

  NotificationDetails:any[] = [
    {
      status:'Success',
      subject:'Committee Amount Receival',
      description:' Arham! You have received the full committee amount on 5th August 2025 ',
      receivedTime:'2 minutes ago'
    },
    
  ]


  goBack()
  {
     this.location.back();
  }




}
