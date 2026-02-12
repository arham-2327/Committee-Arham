import { Location } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { PopoverController } from '@ionic/angular';
import { ApiIntegrationService } from '../services/api-integration.service';
import { Preferences } from '@capacitor/preferences';

@Component({
  standalone:false,
  selector: 'app-committee-participants',
  templateUrl: './committee-participants.page.html',
  styleUrls: ['./committee-participants.page.scss'],
})
export class CommitteeParticipantsPage implements OnInit {

  constructor(private location:Location , private popoverCtrl:PopoverController , private route:ActivatedRoute , private apiService:ApiIntegrationService) { }

 async ngOnInit() {

   this.committeeId = this.route.snapshot.paramMap.get('id');
   
   await Preferences.get({ key: `committeeDetails_${this.committeeId}` }).then((detailPref) => {
     let committeeDetailObj = detailPref.value ? JSON.parse(detailPref.value) : null;
     if (committeeDetailObj) {
       this.committeeDetail = committeeDetailObj;
       this.participants = this.committeeDetail.participants_list || [];
       this.addedCount = this.committeeDetail.addedCount
       console.log('Committee Detail from Preferences:', this.committeeDetail);
       console.log('Participants:', this.participants);
     } else {
       this.apiService.get('committee-list').subscribe((committees: any[]) => {
         this.committeeDetail = committees.find(c => String(c.id) === String(this.committeeId));
         this.participants = this.committeeDetail ? this.committeeDetail.participants_list : [];
         console.log('Committee Detail from API:', this.committeeDetail);
         console.log('Participants:', this.participants);
       });
     }
   });
}
  participants:any[] = [];
  committeeDetail:any;
   committeeId:any;
   addedCount:any
  menuEvent: any = null;               // popover open karne ke liye event
selectedParticipant: any = null;       // jis committee par menu khula

openMenu(ev: Event, participant: any) {
  this.menuEvent = ev;               // event reference popover ko dena zaroori hai
  this.selectedParticipant = participant;
}

closeMenu() {
  this.menuEvent = null;
  this.selectedParticipant = null;
}

   resendInvite(id:any)
  {
    console.log('Resend Invite.');
  }

 async remove(id:any)
  {
    this.participants = this.participants.filter((p) => p.id !== id);
    this.addedCount = this.addedCount -1;
    
    if (this.committeeDetail && Array.isArray(this.committeeDetail.participants_list)) {
      this.committeeDetail.participants_list = this.participants;
      this.committeeDetail.addedCount = this.addedCount;
    } 
    console.log(this.participants);
    await Preferences.set({
      key: `committeeDetails_${this.committeeId}`,
      value: JSON.stringify(this.committeeDetail)
    });
  }

 goBack()
 {
    this.location.back();
 }


}
