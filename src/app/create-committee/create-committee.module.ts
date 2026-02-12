import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { CreateCommitteePageRoutingModule } from './create-committee-routing.module';

import { CreateCommitteePage } from './create-committee.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    CreateCommitteePageRoutingModule
  ],
  declarations: [CreateCommitteePage]
})
export class CreateCommitteePageModule {}
