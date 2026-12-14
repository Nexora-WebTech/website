import { average } from "./average.mjs";
const got = average([1, 2, 3]);
if (got !== 2) {
  console.error(`expected 2, got ${got}`);
  process.exit(1);
}
console.log("ok");
