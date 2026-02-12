import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ToastController } from '@ionic/angular';

@Component({
  standalone:false,
  selector: 'app-reset-password',
  templateUrl: './reset-password.page.html',
  styleUrls: ['./reset-password.page.scss'],
})
export class ResetPasswordPage implements OnInit {

  constructor(private toastCtrl:ToastController , private router:Router) { }

  ngOnInit() {
  }

  resetPassword()
  {
    console.log('Reset Password.');
    this.provideToast('Password Reset Successfully.' , 'toast-success');
    this.router.navigateByUrl('/auth/login');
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
