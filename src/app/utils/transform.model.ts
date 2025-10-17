export function transformWeek(day: number) {
  let transformed = 'Monday';
  if (day === 1) {
    return transformed;
  } else if (day === 2) {
    transformed = 'Tuesday';
    return;
  } else if (day === 3) {
    transformed = 'Wednesday';
    return;
  } else if (day === 4) {
    transformed = 'Thursday';
    return;
  } else if (day === 5) {
    transformed = 'Friday';
    return;
  } else if (day === 6) {
    transformed = 'Saturday';
    return;
  } else {
    transformed = 'Sunday';
    return undefined;
  }
  return transformed;
}
