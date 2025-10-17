export function transformWeek(day: number) {
  let transformed;
  if (day === 1) {
    transformed = 'Monday';
  } else if (day === 2) {
    transformed = 'Tuesday';
  } else if (day === 3) {
    transformed = 'Wednesday';
  } else if (day === 4) {
    transformed = 'Thursday';
  } else if (day === 5) {
    transformed = 'Friday';
  } else if (day === 6) {
    transformed = 'Saturday';
  } else if (day === 7) {
    transformed = 'Sunday';
  }
  return transformed;
}
