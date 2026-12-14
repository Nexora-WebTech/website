import { average } from "./average.mjs";
const got = average([1, 2, 3]);
if (got !== 2) {
  console.error(`expected 2, got ${got}`);
  process.exit(1);
}

let threw = null;
try {
  average([]);
} catch (err) {
  threw = err;
}
if (!(threw instanceof RangeError)) {
  console.error(`expected RangeError for empty list, got ${threw}`);
  process.exit(1);
}
console.log("ok");
