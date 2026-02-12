import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DrawingCommitteesPage } from './drawing-committees.page';

describe('DrawingCommitteesPage', () => {
  let component: DrawingCommitteesPage;
  let fixture: ComponentFixture<DrawingCommitteesPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(DrawingCommitteesPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
