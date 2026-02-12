import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { interval,map,Observable } from 'rxjs';
import { ApiIntegrationService } from '../services/api-integration.service';
import { Preferences } from '@capacitor/preferences';
@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage implements OnInit{

  constructor(private router:Router , private apiService:ApiIntegrationService ) {}

  async ngOnInit() {
    let user = await Preferences.get({key:'User'})
    this.userInfo = user.value ? JSON.parse(user.value) : null;
     this.userRole = this.userInfo?.role
    console.log(this.userInfo);
    console.log(this.userRole)

    const storedList = await Preferences.get({key:'committeeList'})
     if(storedList.value)
     {
      this.CommitteeList = JSON.parse(storedList.value);
      this.CommitteeList = this.CommitteeList.filter((c:any)=>c.status === 'Active');
     }
     else {
       this.getCommitteeList();
     }
    
  }

  CommitteeList:any[] = []; 

menuEvent: any = null;               // popover open karne ke liye event
selectedCommittee: any = null;       // jis committee par menu khula
 userInfo:any;
 userRole:any;
openMenu(ev: Event, committee: any) {
  this.menuEvent = ev;               // event reference popover ko dena zaroori hai
  this.selectedCommittee = committee;
}

closeMenu() {
  this.menuEvent = null;
  this.selectedCommittee = null;
}

createCommittee()
{
  this.router.navigateByUrl('/create-committee');
}

  getCommitteeList() {
    this.apiService.getCommitteeList().subscribe((data: any[]) => {
      this.CommitteeList = data || [];
      console.log('Committee Lists: ' , data)
    });
  }

  onEdit(id:any)
  {
    if (!id) return;
    this.closeMenu();
    this.router.navigate(['/create-committee'] , { queryParams: { id}});
  }

async onRemove(id?: string | number) {
  if (!id) return;
  this.closeMenu();
 console.log('Delete:' , id)

 this.CommitteeList = this.CommitteeList.filter((c)=>c.id !== id )

 await Preferences.set({key:'committeeList' , value:JSON.stringify(this.CommitteeList)})
  
 console.log(this.CommitteeList);
}

   goToCommitteeDetail(id:any)
  { 
     this.router.navigate([`/committee-detail/${id}`])  
  }
  





}



