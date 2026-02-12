import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CommitteeParticipantsPage } from './committee-participants.page';

describe('CommitteeParticipantsPage', () => {
  let component: CommitteeParticipantsPage;
  let fixture: ComponentFixture<CommitteeParticipantsPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(CommitteeParticipantsPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
