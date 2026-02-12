import { Location } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { IonPopover } from '@ionic/angular';
import { ApiIntegrationService } from '../services/api-integration.service';
import { Preferences } from '@capacitor/preferences';

@Component({
  standalone:false,
  selector: 'app-committee-list',
  templateUrl: './committee-list.page.html',
  styleUrls: ['./committee-list.page.scss'],
})
export class CommitteeListPage implements OnInit {

  constructor(private location:Location , private router:Router , private apiService:ApiIntegrationService) { }

async ngOnInit() {

  const storedList = await Preferences.get({key:'committeeList'});
 if (storedList.value)
 {
   this.CommitteeList = JSON.parse(storedList.value);
 }
 else {
    this.getCommitteeList();
 }

    this.getActiveCommittees();
    this.getInactiveCommittees();
    this.getFinishedCommittees()
  }

 CommitteeList:any[] = [];
 activeCommittees:any[]=[];
 inactiveCommittees:any[]=[];
 finishedCommittees:any[]=[];
 sendInvite:boolean = false

menuEvent: any = null;               // popover open karne ke liye event
selectedCommittee: any = null;       // jis committee par menu khula

openMenu(ev: Event, committee: any) {
  this.menuEvent = ev;               // event reference popover ko dena zaroori hai
  this.selectedCommittee = committee;
}

closeMenu() {
  this.menuEvent = null;
  this.selectedCommittee = null;
}

onEdit(id?: string | number) {
  if (!id) return;
  this.closeMenu();
 console.log('Edit:' ,id) 
  this.router.navigate(['/create-committee'], { queryParams: { id } });
}

onRemove(id?: string | number) {
  if (!id) return;
  this.closeMenu();

 

}

 deleteActiveCommittee(index:any)
{
  this.activeCommittees.splice(index,1); 
}

deleteInactiveCommittee(index:any)
{
   this.inactiveCommittees.splice(index,1);
}

deleteFinishedCommittee(index:any)
{
   this.finishedCommittees.splice(index,1);  
}

editCommittee(index:any)
{
   this.router.navigate(['/create-committee'])
}

 getCommitteeList() {
    this.apiService.getCommitteeList().subscribe( async (data: any[]) => {
      this.CommitteeList = data || [];
     
      await Preferences.set ({key:'committeeList' , value:JSON.stringify(this.CommitteeList)})
      console.log('Committee Lists: ' , this.CommitteeList);
    });
  }

  getActiveCommittees()
  {
     this.activeCommittees = this.CommitteeList.filter((c)=> c.status == 'Active')
     console.log(this.activeCommittees);
  }
  getInactiveCommittees()
  {
    this.inactiveCommittees = this.CommitteeList.filter((c)=>c.status == 'Inactive')
  }

  getFinishedCommittees()
  {
    this.finishedCommittees = this.CommitteeList.filter((c)=>c.status == 'Finished' )
  }

  goToCommitteeDetail(id:any)
  { 
     this.router.navigate([`/committee-detail/${id}`])  
  }

  statusClick()
  {
     console.log('Status button clicked.');
  }


  goBack()
  {
     this.location.back();  
    console.log('Go back!');
  } 


}
