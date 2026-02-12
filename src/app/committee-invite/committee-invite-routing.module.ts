import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { CommitteeInvitePage } from './committee-invite.page';

const routes: Routes = [
  {
    path: '',
    component: CommitteeInvitePage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class CommitteeInvitePageRoutingModule {}
