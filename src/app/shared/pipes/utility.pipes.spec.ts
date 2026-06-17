import { TestBed } from '@angular/core/testing';
import { SearchPipe, TruncatePipe, RelativeTimePipe } from './utility.pipes';

describe('Utility Pipes', () => {
  describe('SearchPipe', () => {
    const pipe = new SearchPipe();
    const items = [
      { name: 'Alice', email: 'alice@test.com' },
      { name: 'Bob', email: 'bob@test.com' },
    ];

    it('should filter by search term', () => {
      expect(pipe.transform(items, 'alice', ['name'])).toEqual([items[0]]);
    });

    it('should return all when term is empty', () => {
      expect(pipe.transform(items, '', ['name'])).toEqual(items);
    });
  });

  describe('TruncatePipe', () => {
    const pipe = new TruncatePipe();

    it('should truncate long strings', () => {
      expect(pipe.transform('Hello World', 5)).toBe('Hello...');
    });
  });

  describe('RelativeTimePipe', () => {
    it('should return just now for recent dates', () => {
      TestBed.configureTestingModule({});
      const pipe = new RelativeTimePipe();
      expect(pipe.transform(new Date())).toBe('just now');
    });
  });
});
