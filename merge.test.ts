import { test, expect } from "vitest";
import { merge } from "./merge.ts";

test("test1 : merge three collections", () => {
  expect(merge([0, 3, 6], [1, 4, 7], [8, 5, 2])).toEqual([0, 1, 2, 3, 4, 5, 6, 7, 8]);
});
test("test2 : all collections are empty", () => {
  expect(merge([], [], [])).toEqual([]);
});
test("test3 : only collection_1 has values", () => {
  expect(merge([1, 2, 3], [], [])).toEqual([1, 2, 3]);
});
test("test4 : only collection_2 has values", () => {
  expect(merge([], [1, 2, 3], [])).toEqual([1, 2, 3]);
});
test("test5 : only collection_3 has values", () => {
  expect(merge([], [], [3, 2, 1])).toEqual([1, 2, 3]);
});
test("test6 : duplicate values", () => {
  expect(merge([0, 1, 1], [1, 2], [2, 1, 0])).toEqual([0, 0, 1, 1, 1, 1, 2, 2]);
});
test("test7 : different lengths", () => {
  expect(merge([5], [0, 1, 2, 3, 4, 6], [10, 7])).toEqual([0, 1, 2, 3, 4, 5, 6, 7, 10]);
});
test("test8 : ranges do not overlap", () => {
  expect(merge([7, 8], [4, 5], [2, 1])).toEqual([1, 2, 4, 5, 7, 8]);
}); 