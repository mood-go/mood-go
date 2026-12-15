import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ContentSuggestion } from './content-suggestion';

describe('ContentSuggestion', () => {
  let component: ContentSuggestion;
  let fixture: ComponentFixture<ContentSuggestion>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ContentSuggestion],
    }).compileComponents();

    fixture = TestBed.createComponent(ContentSuggestion);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
