import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  
  {
     path:'',
     redirectTo:'/auth/login',
     pathMatch: 'full'
  },

  {
     path:'auth',
     loadChildren:()=>import('./Modules/auth/auth-module').then((m)=>m.AuthModule)
  },
  
  // {
  //   path: 'home',
  //   loadChildren: () => import('./home/home.module').then( m => m.HomePageModule)
  // },
  {
    path: 'create-committee',
    loadChildren: () => import('./create-committee/create-committee.module').then( m => m.CreateCommitteePageModule)
  },
  // {
  //   path: 'committee-list',
  //   loadChildren: () => import('./committee-list/committee-list.module').then( m => m.CommitteeListPageModule)
  // },
  {
    path: 'committee-detail/:id',
    loadChildren: () => import('./committee-detail/committee-detail.module').then( m => m.CommitteeDetailPageModule),
  },
  // {
  //   path: 'payments',
  //   loadChildren: () => import('./payments/payments.module').then( m => m.PaymentsPageModule)
  // },
  {
    path: 'tabs',
    loadChildren: () => import('./tabs/tabs.module').then( m => m.TabsPageModule)
  },
  {
    path: 'committee-invite',
    loadChildren: () => import('./committee-invite/committee-invite.module').then( m => m.CommitteeInvitePageModule)
  },
  {
    path: 'committee-detail/:id/participants',
    loadChildren: () => import('./committee-participants/committee-participants.module').then( m => m.CommitteeParticipantsPageModule)
  },
  {
    path: 'committee-detail/:id/drawing-turns',
    loadChildren: () => import('./drawing-committees/drawing-committees.module').then( m => m.DrawingCommitteesPageModule)
  },
  {
    path: 'edit-profile',
    loadChildren: () => import('./edit-profile/edit-profile.module').then( m => m.EditProfilePageModule)
  },
  {
    path: 'notifications',
    loadChildren: () => import('./notifications/notifications.module').then( m => m.NotificationsPageModule)
  },
  {
    path: 'notification-detail',
    loadChildren: () => import('./notification-detail/notification-detail.module').then( m => m.NotificationDetailPageModule)
  },
  
  
  
  // {
  //   path: '',
  //   redirectTo: 'home',
  //   pathMatch: 'full'
  // },
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }
