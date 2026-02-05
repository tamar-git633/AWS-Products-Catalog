import { TestBed } from '@angular/core/testing';

import { StoreServie } from './store-servie';

describe('StoreServie', () => {
  let service: StoreServie;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(StoreServie);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
