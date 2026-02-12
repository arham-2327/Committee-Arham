import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { CommitteeParticipantsPageRoutingModule } from './committee-participants-routing.module';

import { CommitteeParticipantsPage } from './committee-participants.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    CommitteeParticipantsPageRoutingModule
  ],
  declarations: [CommitteeParticipantsPage]
})
export class CommitteeParticipantsPageModule {}
