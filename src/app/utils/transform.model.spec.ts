import { transformWeek } from './transform.model';

describe('Transform week modal', () => {
  it('should accept a number and return the corresponding day', () => {
    expect(transformWeek(1)).toBe('Monday');
  });
  it('should return undefined for an invalid number entry', () => {
    expect(transformWeek(9)).not.toBeDefined();
  });
});
