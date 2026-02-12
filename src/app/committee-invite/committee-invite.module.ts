import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { CommitteeInvitePageRoutingModule } from './committee-invite-routing.module';

import { CommitteeInvitePage } from './committee-invite.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    CommitteeInvitePageRoutingModule
  ],
  declarations: [CommitteeInvitePage]
})
export class CommitteeInvitePageModule {}
