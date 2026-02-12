import { Location } from '@angular/common';
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { App } from '@capacitor/app';
import { Capacitor } from '@capacitor/core';
import { AlertController, Platform } from '@ionic/angular';
// import { SafeArea } from '@capacitor-community/safe-area';
import { SafeArea } from 'capacitor-plugin-safe-area';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: false,
})
export class AppComponent {
  constructor(private platform: Platform , private router:Router , private location:Location , private AlertCtrl:AlertController) {
    this.initializeApp();
    this.backButtonEvent();
  }

  ngOnInit(){}

   backButtonEvent()
   {
     this.platform.ready().then(()=>{
      this.platform.backButton.subscribeWithPriority(10,()=>{

     let currentUrl = this.router.url;
     console.log(currentUrl);

     if (currentUrl === '/tabs/home')
     {
      this.backButtonAlert();
     }
     else {
      this.location.back();
     }
      })
    })
  }


   async backButtonAlert()
   {
      const alert = await this.AlertCtrl.create({
        message:'If you want to exit the app, click on Exit App button.',
        buttons:[
          {
            text:'Cancel',
            role:'cancel',
            cssClass:'alert-cancel'
          },
          {
            text:'Exit App',
            handler(){
              App.exitApp();
            },
            cssClass:'alert-exit'
          }
        ] 
      })
      await alert.present(); 
   }

  async initializeApp()
  {
    await this.platform.ready();

    const { insets } = await SafeArea.getSafeAreaInsets();
    this.applyInsetsToCSS(insets);
    console.log(insets);

    const { statusBarHeight } = await SafeArea.getStatusBarHeight();
    console.log(statusBarHeight, 'statusbarHeight');

    SafeArea.addListener('safeAreaChanged', data => {
      this.applyInsetsToCSS(data.insets);
    });
  }

  private applyInsetsToCSS(insets: any) {
    for (const [key, value] of Object.entries(insets)) {
      document.documentElement.style.setProperty(
        `--safe-area-inset-${key}`,
        `${value}px`
      );
    }
  }
}




