import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { TabsPage } from './tabs.page';

const routes: Routes = [
  {
    path: '',
    component: TabsPage,
    children:[
    
       {
         path:'home',
         loadChildren:()=> import('../home/home.module').then((m)=> m.HomePageModule)
       },
       {
         path:'committee-list',
         loadChildren:()=> import('../committee-list/committee-list.module').then((m)=>m.CommitteeListPageModule)
       },
       {
        path:'payment',
        loadChildren:()=>import('../payments/payments.module').then((m)=>m.PaymentsPageModule)
       },
       {
        path:'profile',
        loadChildren:()=>import('../profile/profile.module').then((m)=>m.ProfilePageModule)
       },
  //      {
  //   path: 'committee-participants',
  //   loadChildren: () => import('../committee-participants/committee-participants.module').then( m => m.CommitteeParticipantsPageModule)
  // },
  // {
  //   path: 'drawing-committees',
  //   loadChildren: () => import('../drawing-committees/drawing-committees.module').then( m => m.DrawingCommitteesPageModule)
  // },
       {
        path:'',
        redirectTo:'/tabs/home',
        pathMatch:'full'
       }

    ]






  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class TabsPageRoutingModule {}
