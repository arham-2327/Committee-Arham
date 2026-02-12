import { Location } from '@angular/common';
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Preferences } from '@capacitor/preferences';
import { Icon } from 'ionicons/dist/types/components/icon/icon';

@Component({
  standalone:false,
  selector: 'app-profile',
  templateUrl: './profile.page.html',
  styleUrls: ['./profile.page.scss'],
})
export class ProfilePage implements OnInit {

  constructor(private location:Location , private router:Router , private cdr:ChangeDetectorRef) { }

  ngOnInit()
  {
     window.addEventListener('user-updated', this.onUserUpdated);
  }
  
  ngOnDestroy()
{
   window.removeEventListener('user-updated', this.onUserUpdated);
}

 async ionViewDidEnter() {
 
  let storedUser = await Preferences.get({key:'User'})     
 
  this.user = storedUser.value ? JSON.parse(storedUser.value) : null
  console.log(this.user);


  }

   user:any;
   OptionsArray:any[] = [
  {
    icon:'list',
    name:'All Committees',
    link:'/tabs/committee-list'
  },
  {
    icon:'wallet',
    name:'My Payments',
    link:'/tabs/payment'
  },
  {
    icon:'notifications',
    name:'Notifications',
    link:'/notifications'
  },
  {
    icon:'sync',
    name:'Change Password',
    link:'/auth/change-password'
  },
 ];

   onUserUpdated = (e: any) => {
  this.user = e.detail;          
  this.cdr?.markForCheck?.();
  this.cdr?.detectChanges?.();
};

 gotoEditProfile()
 {
   this.router.navigate(['/edit-profile'])
 }

 LogOut()
 {
  this.router.navigateByUrl('/auth/login' , {replaceUrl:true})
 }

  goBack()
  {
    this.location.back();
  }
}
