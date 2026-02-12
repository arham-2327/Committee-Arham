import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { DrawingCommitteesPage } from './drawing-committees.page';

const routes: Routes = [
  {
    path: '',
    component: DrawingCommitteesPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class DrawingCommitteesPageRoutingModule {}
