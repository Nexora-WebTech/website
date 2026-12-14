// Returns the average of a list of numbers.
// Throws a RangeError if the list is empty.
export function average(nums) {
  if (nums.length === 0) throw new RangeError("average() of empty list");
  let sum = 0;
  for (let i = 0; i < nums.length; i++) sum += nums[i];
  return sum / nums.length;
}
