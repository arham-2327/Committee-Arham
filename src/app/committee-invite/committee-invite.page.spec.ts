import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CommitteeInvitePage } from './committee-invite.page';

describe('CommitteeInvitePage', () => {
  let component: CommitteeInvitePage;
  let fixture: ComponentFixture<CommitteeInvitePage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(CommitteeInvitePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
