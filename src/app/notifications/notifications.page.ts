import { Location } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  standalone:false,
  selector: 'app-notifications',
  templateUrl: './notifications.page.html',
  styleUrls: ['./notifications.page.scss'],
})
export class NotificationsPage implements OnInit {

  constructor(private location:Location , private router:Router) { }

  ngOnInit() {
  }

isReadActive:boolean = false;
isUnreadActive:boolean = false;

Unread()
{
  this.isUnreadActive = true;
}

 ReadNotifications:any[] = [

 {
     subject: ' Committee installment ',
      notes: ' Your Committee installment has been received.',
      created_at: '2m ago',
       status:'success'
 },

 {
    subject:'Payment Failed',
    notes:'There is a problem regarding payment failure.',
    created_at:'Yesterday',
    status:'failure'
 }
]

 UnreadNotifications:any[] = [

 {
     subject: ' Total Committee Amount',
      notes: 'You have received the total committee amount.',
      created_at: '2m ago',
       status:'success'
 },

 {
    subject:'Defaulter Alert',
    notes:'M.Bilal has been declared a committee defaulter.',
    created_at:'Yesterday',
    status:'failure'
 }
]

goToNotificationDetail()
{
   this.router.navigate(['/notification-detail'])
}





goBack()
{
  this.location.back();
}



}
