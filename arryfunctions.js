//1 How do you find the maximum number in an array using the reduce method?// sample example of aarry functions
const arr1 = [1, 2, 3, 4, 5];
 let result1 = arr1.reduce((a,b)=> Math.max(a,b));
//  console.log(result1)

 // 2 How do you remove duplicates from an array?
 const arr2 = [1, 2, 2, 3, 4, 4, 5];
 let result2 = [...new Set(arr2)];
//  console.log(result2);

// 3 How do you merge two arrays and remove duplicates?
const darr1 = [1, 2, 3];
const darr2 = [3, 4, 5];
let result3 = [...new Set([...darr1, ...darr2])]
console.log("reomve dublictes", result3);

