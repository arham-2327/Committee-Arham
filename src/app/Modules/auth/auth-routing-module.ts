import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [

  {
    path:'',
    loadChildren:()=>import('./login/login.module').then((m)=>m.LoginPageModule),
    pathMatch:'full'
  },
 {
   path:'signup',
   loadChildren:()=>import('./signup/signup.module').then((m)=>m.SignupPageModule)
 },

 {
    path: 'login',
    loadChildren: () => import('./login/login.module').then( m => m.LoginPageModule)
  },
  {
    path: 'change-password',
    loadChildren: () => import('./change-password/change-password.module').then( m => m.ChangePasswordPageModule)
  },
  {
    path: 'forgot-password',
    loadChildren: () => import('./forgot-password/forgot-password.module').then( m => m.ForgotPasswordPageModule)
  },
  {
    path:'reset-password',
    loadChildren:()=>import('./reset-password/reset-password.module').then((m)=> m.ResetPasswordPageModule)
  }


];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AuthRoutingModule { }
