import { Location } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Preferences } from '@capacitor/preferences';

@Component({
  standalone:false,
  selector: 'app-committee-invite',
  templateUrl: './committee-invite.page.html',
  styleUrls: ['./committee-invite.page.scss'],
})
export class CommitteeInvitePage implements OnInit {

  constructor(private location:Location , private router:Router) { }

 async ngOnInit() {
    let user = await Preferences.get({key:'User'})
    this.userInfo = user.value ? JSON.parse(user.value) : null;
     this.userRole = this.userInfo?.role
    this.getCommitteeList();  

  }

CommitteeList:any[] = [];
userInfo:any;
userRole:any;

  getCommitteeList()
  {
    this.CommitteeList = [
     {
      id:1,
       name:'Friends Committee',
       status:'Active',
       total_amount:'1,00,000',
       monthly_amount:'10,000',
       months_duration:'10',
       participants:'10'
     },
    //  {
    //   id:2,
    //    name:'Group Committee',
    //    status:'Inactive',
    //    total_amount:'10,000',
    //    monthly_amount:'1,000',
    //    months_duration:'10',
    //    participants:'10'
    //  },
    //  {
    //    id:3,
    //    name:'Car Committee',
    //    status:'Finished',
    //    total_amount:'10,00,000',
    //    monthly_amount:'1,00,000',
    //    months_duration:'10',
    //    participants:'10'
    //  },  
 ]

  }

  goToCommitteeDetail(id:any)
  { 
     this.router.navigate([`/committee-detail/${id}`])  
  }

goBack()
{
  this.location.back();
}

}
