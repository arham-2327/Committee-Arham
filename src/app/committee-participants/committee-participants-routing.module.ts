import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { CommitteeParticipantsPage } from './committee-participants.page';

const routes: Routes = [
  {
    path: '',
    component: CommitteeParticipantsPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class CommitteeParticipantsPageRoutingModule {}
