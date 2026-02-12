import { Location } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ApiIntegrationService } from '../services/api-integration.service';
import { Preferences } from '@capacitor/preferences';

@Component({
  standalone:false,
  selector: 'app-drawing-committees',
  templateUrl: './drawing-committees.page.html',
  styleUrls: ['./drawing-committees.page.scss'],
})
export class DrawingCommitteesPage implements OnInit {

  constructor(private location:Location , private route:ActivatedRoute , private apiService:ApiIntegrationService) { }

participants: any[] = [];
selectedInstallment: number = 0;
turnMode: 'manual' | 'auto' = 'auto';
currentWinnerIndex: number | null = null;
committeeId:any;
committeeDetail:any;
installmentOptions:any;  
turnsPopoverOpts = {
  cssClass: 'turns-popover',   // key to style the popover
  showBackdrop: true,
  animated: true
};


ngOnInit() {
  this.route.paramMap.subscribe(async params => {
    this.committeeId = params.get('id');
    // Try to get committee detail from Preferences first
    
    const detailPref = await Preferences.get({ key: `committeeDetails_${this.committeeId}` });
    let committeeDetailObj = detailPref.value ? JSON.parse(detailPref.value) : null;
    if (committeeDetailObj) {
      this.committeeDetail = committeeDetailObj;
      
      if (!this.committeeDetail.participants_turns || !this.committeeDetail.participants_turns.length) {
        this.committeeDetail.participants_turns = (this.committeeDetail.participants_list || []).map((p: any) => ({
          id: p.id,
          name: p.name,
          email: p.email,
          profile_pic: p.profile_pic,
          draw_no: 0
        }));
        // Save updated committeeDetail to Preferences
        await Preferences.set({
          key: `committeeDetails_${this.committeeId}`,
          value: JSON.stringify(this.committeeDetail)
        });
      }
      this.loadParticipantsForCommittee();
    } else {
      // Fallback to mock API
      const allCommittees = this.apiService.get('committee-list');
      allCommittees.subscribe((committees: any[]) => {
        this.committeeDetail = committees.find(c => String(c.id) === String(this.committeeId));
        this.loadParticipantsForCommittee();
      });
    }
  });
}

loadParticipantsForCommittee() {
  this.participants = this.committeeDetail.participants_turns.map((p:any)=>({...p}));
  console.log('Participants for Drawing:' , this.participants);
}


setTurnMode(mode: 'manual' | 'auto') {
  this.turnMode = mode;
  this.currentWinnerIndex = null;
  this.participants = this.participants.map(p => ({ ...p, draw_no: 0 }));
}

assignManualDraw(idx: number) {
  const nextNo = Math.max(0, ...this.participants.map(p => Number(p.draw_no) || 0)) + 1;
  if (!this.participants[idx].draw_no) {
    this.participants[idx].draw_no = nextNo;
    this.currentWinnerIndex = idx;
  }
}

selectWinner() {
  const list = this.participants;
  const cycleComplete = list.length > 0 && list.every(p => Number(p.draw_no) > 0);
  if (cycleComplete) {
    this.participants = list.map(p => ({ ...p, draw_no: 0 }));
    this.currentWinnerIndex = null;
    return;
  }
  const remaining = list.map((p, idx) => ({ p, idx })).filter(x => !Number(x.p.draw_no));
  if (!remaining.length) {
    this.participants = list.map(p => ({ ...p, draw_no: 0 }));
    this.currentWinnerIndex = null;
    return;
  }
  const pick = remaining[Math.floor(Math.random() * remaining.length)];
  const nextNo = Math.max(0, ...list.map(p => Number(p.draw_no) || 0)) + 1;
  this.participants[pick.idx] = { ...pick.p, draw_no: nextNo };
  this.currentWinnerIndex = pick.idx;
}

async saveDrawOrder() {
  if (this.committeeDetail ) {
    this.committeeDetail.participants_turns = this.participants.map(p => ({ ...p }));
    this.committeeDetail.turns_method = this.turnMode;
    console.log('Draw Order :' , this.committeeDetail.participants_turns ,  )
   console.log('Method:' , this.committeeDetail.turns_method);
  
  await Preferences.set({key:`committee/${this.committeeId}/Turn Order:` , value:JSON.stringify(this.committeeDetail.participants_turns)});
   await Preferences.set({key:`committee/${this.committeeId}/Turn Method:` , value:JSON.stringify(this.committeeDetail.turns_method)});
  }

}


 goBack()
  {
     this.location.back();
  }

}
