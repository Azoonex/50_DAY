class Solution {
  /**
   * @param {string[]} strs
   * @returns {string}
   */
  // encode(strs: string[]): string {
  //   let encode = "";
  //   for (const str of strs) {
  //     encode += `${str.length}#${str}`;
  //   }
  //   console.log(encode);

  //   this.decode(encode);
  //   return "";
  // }

  /**
   * @param {string} str
   * @returns {string[]}
   */
  // decode(str: string): string[] {
  //   const result = [];
  //   console.log("str", str);
  //   for (let i = 0; str.length > i; i++) {
  //     let prevChar = i === 0 ? str[i] : str[i - 1];

  //     if (str[i] === "#" && !isNaN(Number(prevChar))) {
  //       const extractStr = str.substring(i - 1, Number(prevChar));
  //       console.log("prev", prevChar);
  //       console.log("string", extractStr);
  //       result.push();
  //     }
  //   }
  //   return [];
  // }

  productExceptSelf(nums: number[]): number[] {
    const n = nums.length;
    const result: number[] = new Array(n).fill(1);

    let prefix = 1;
    for (let i = 0; i < n; i++) {
      result[i] = prefix;
      prefix *= nums[i];
    }

    let suffix = 1;
    for (let i = n - 1; i >= 0; i--) {
      result[i] *= suffix;
      suffix *= nums[i];
    }
    return result;
  }
}

const solutionModule = new Solution();
// console.log(solutionModule.productExceptSelf([1, 2, 4, 6]));

// What is the recursion function in Ts

function factorial(n: number): number {
  if (n <= 1) return 1;
  return n * factorial(n - 1);
}

// const resultFactorial = factorial(4);
// console.log(resultFactorial); // Output: 120

function sum(list: number[]): number {
  if (list.length === 0) return 0;
  console.log("list", list);
  const [head, ...tail] = list;
  console.log("head", head);
  console.log("tail", tail);
  return head + sum(tail);
}

// const resultSum = sum([1, 2, 3, 4]);
// console.log(resultSum); // Output: 10

function reverse<T>(list: T[]): T[] {
  if (list.length === 0) return list;
  console.log("list", list.slice(1));
  return [...reverse(list.slice(list.length - 1)), list[1]];
}
const resultReverse = reverse([1, 2, 3, 4, 5, 6]);
console.log("resultREverse", resultReverse);
// Call Stack / Base case
