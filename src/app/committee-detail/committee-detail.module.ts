import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { CommitteeDetailPageRoutingModule } from './committee-detail-routing.module';

import { CommitteeDetailPage } from './committee-detail.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    CommitteeDetailPageRoutingModule
  ],
  declarations: [CommitteeDetailPage]
})
export class CommitteeDetailPageModule {}
