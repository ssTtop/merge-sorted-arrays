import { merge } from "./merge.ts";
let a:number[] = [5];
let b:number[] = [0, 1, 2, 3, 4, 6];
let c:number[] = [10, 7];
let ans = merge(a,b,c);
console.log(ans);