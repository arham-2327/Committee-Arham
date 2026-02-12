import { Location } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';
import { Preferences } from '@capacitor/preferences';
import { NavController, ToastController } from '@ionic/angular';

@Component({
  standalone:false,
  selector: 'app-edit-profile',
  templateUrl: './edit-profile.page.html',
  styleUrls: ['./edit-profile.page.scss'],
})

export class EditProfilePage implements OnInit {

  constructor(private location:Location , private toastCtrl:ToastController , private router:Router , private nav:NavController) { }

   ngOnInit()
   {

   }

 async ionViewWillEnter() {
     let storedUser = await Preferences.get({key:'User'})     
 
  this.user = storedUser.value ? JSON.parse(storedUser.value) : null
  console.log(this.user);

  this.editProfile = {
    name: this.user?.name,
    phone:this.user?.phone,
    email:this.user?.email,
    profile_pic:this.user?.profile_pic
   }
 
 }

  user:any;
 editProfile:any = {
  name:'',
  phone:'',
  email:'',
  profile_pic:''
 }

  async takePicture() {
  const image = await Camera.getPhoto({
    quality: 90,
    allowEditing: false,
    saveToGallery:false,
    resultType: CameraResultType.DataUrl,
    source:CameraSource.Prompt
  });

   var imageUrl = image.dataUrl
 
   if (image?.dataUrl)
  {
     this.editProfile.profile_pic = imageUrl
     console.log('pic:' ,this.editProfile.profile_pic);
  }
};

async saveChanges()
{
  this.user = {...this.user , ...this.editProfile}
  console.log(this.user);
   await Preferences.set({key:'User' , value:JSON.stringify(this.user)})
  
   this.provideToast('Changes saved successfully' , 'toast-success')
  window.dispatchEvent(new CustomEvent('user-updated', { detail: this.user }));

    this.nav.navigateBack('tabs/profile');
}


goBack()
{
  this.location.back();
}

async provideToast(message:any , cssClass:any)
 {
   const toast = await this.toastCtrl.create({
     message,
     cssClass,
     duration:1000,    
   })
   await toast.present();
 }

}
