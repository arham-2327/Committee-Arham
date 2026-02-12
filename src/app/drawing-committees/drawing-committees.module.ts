import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { DrawingCommitteesPageRoutingModule } from './drawing-committees-routing.module';

import { DrawingCommitteesPage } from './drawing-committees.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    DrawingCommitteesPageRoutingModule
  ],
  declarations: [DrawingCommitteesPage]
})
export class DrawingCommitteesPageModule {}
