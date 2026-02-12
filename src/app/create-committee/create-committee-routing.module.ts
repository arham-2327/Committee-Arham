import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { CreateCommitteePage } from './create-committee.page';

const routes: Routes = [
  {
    path: '',
    component: CreateCommitteePage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class CreateCommitteePageRoutingModule {}
