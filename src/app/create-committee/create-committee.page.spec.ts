import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CreateCommitteePage } from './create-committee.page';

describe('CreateCommitteePage', () => {
  let component: CreateCommitteePage;
  let fixture: ComponentFixture<CreateCommitteePage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(CreateCommitteePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
