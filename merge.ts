export function merge(collection_1:number[], collection_2:number[], collection_3:number[]): number[]{
    let i = 0;
    let j = 0;
    let k = collection_3.length-1;
    let ans: number[] = [];

    while(i < collection_1.length || j < collection_2.length || k >= 0){
        let a = collection_1[i] ?? Infinity;
        let b = collection_2[j] ?? Infinity;
        let c = collection_3[k] ?? Infinity;
        
        if(a <= b && a <= c){
            ans.push(a);
            ++i;
        }
        else if(b<=a && b<=c){
            ans.push(b);
            ++j;
        }
        else{
            ans.push(c);
            --k;
        }
    }
    return ans;
}
