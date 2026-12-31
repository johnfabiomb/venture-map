// Default Angular CLI scaffold ("should create"). It provides no router, so the component's inject(ActivatedRoute) most likely fails (tests were not run in this audit).
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MapExploreComponent } from './map-explore.component';

describe('MapExploreComponent', () => {
  let component: MapExploreComponent;
  let fixture: ComponentFixture<MapExploreComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MapExploreComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(MapExploreComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
