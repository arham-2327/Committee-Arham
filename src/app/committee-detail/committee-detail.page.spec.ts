import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CommitteeDetailPage } from './committee-detail.page';

describe('CommitteeDetailPage', () => {
  let component: CommitteeDetailPage;
  let fixture: ComponentFixture<CommitteeDetailPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(CommitteeDetailPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
