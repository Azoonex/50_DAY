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
// const resultReverse = reverse([1, 2, 3, 4, 5, 6]);
// console.log("resultREverse", resultReverse);
// Call Stack / Base case

function sum2(list: number[], acc: number): number {
  if (list.length === 0) return acc;

  return sum2(list.slice(1), acc + list[0]);
}

const result2 = sum2([1, 3, 5, 2, 78, 2], 2);

// console.log("result2", result2);

function reverse2<T>(list: number[], acc: T[]): T[] {
  if (list.length === 0) return acc;
  return reverse2(list.slice(1), [acc[0], ...acc]);
}

const resultReverse = reverse2([1, 3, 5, 2, 78, 2], [3, 1, 3, 54]);
// console.log("resultReverse", resultReverse);

type NestedArrayT = (number | NestedArrayT)[];

function flatten(arr: NestedArrayT) {
  const out: number[] = [];
  for (const item of arr) {
    if (Array.isArray(item)) out.push(...flatten(item));
    else out.push(item);
  }
  return out;
}

interface Category {
  title: string;
  children?: Category[];
}

const tree: Category = {
  title: "دیجیتال",
  children: [
    {
      title: "موبایل",
      children: [{ title: "آیفون" }, { title: "سامسونگ" }],
    },
    {
      title: "لپ‌تاپ",
    },
  ],
};

class CollectPath {
  public collect(node: Category, prefix: string = ""): string[] {
    const path = prefix ? `${prefix} > ${node.title}` : node.title;
    if (!node.children?.length) return [path];
    return node.children.flatMap((c) => this.collect(c, path));
  }
}

const CollectArray = new CollectPath();
const collectArr = CollectArray.collect(tree);

// console.log(collectArr);

type DotNotation<T, Prefix extends string = ""> = T extends object
  ? {
      [K in keyof T & string]:
        | (Prefix extends "" ? K : `${Prefix}.${K}`)
        | DotNotation<T[K], Prefix extends "" ? K : `${Prefix}.${K}`>;
    }[keyof T & string]
  : never;

// تستش کنیم:
interface UserSettings {
  theme: "dark" | "light";
  user: {
    profile: {
      name: string;
      age: number;
    };
    settings: {
      notifications: boolean;
    };
  };
}

type ValidPaths = DotNotation<UserSettings>;

function identity(value: any): any {
  return value;
}

function identity2<T>(value: T): T {
  return value;
}
// console.log(identity2("string"));

const newPerson = <TPerson>(person: TPerson): TPerson => {
  return person;
};

const pair = <T>(first: T, second: T): [T, T] => {
  return [first, second];
};

// This fun is warning
function getLength<T extends string>(value: T): number {
  return value.length;
}

// bast practice
function getLen<T extends { length: number }>(value: T): number {
  return value.length;
}

getLen([1, 2, 3]);

function getProperty<T, K extends keyof T>(object: T, key: K): T[K] {
  return object[key];
}

const user2 = {
  name: "Ava",
  age: 28,
  active: true,
};

const name2 = getProperty(user2, "name"); // string
const age = getProperty(user2, "age");

const getMax = (a: number, b: number) => Math.max(a, b);

console.log(
  "[1,2,3,4,5].reduce(getMax,30)",
  [1, 2, 3, 4, 5].reduce(getMax, 30),
);
// console.log(Math.min(Infinity));
const objects = [{ x: 1 }, { x: 2 }, { x: 3 }];

const sumResult = objects.reduce((acc, curr) => acc + curr.x, 0);

const pipe =
  <T>(...functions: T[]) =>
  (initialValue: number) =>
    functions.reduce((acc, fn: any) => fn(acc), initialValue);

const double = (x: number) => 2 * x;
const triple = (x: number) => 3 * x;

const multiply6 = pipe(double, triple);

// console.log("double", multiply6(6));

function isValidSudoku(board: string[][]) {
  board;
}

console.log("---------------------------------------");

class SolutionTwo {
  isValidSudoku(board: string[][]): boolean {
    const rows: Set<string>[] = Array.from({ length: 9 }, () => new Set());
    const cols: Set<string>[] = Array.from({ length: 9 }, () => new Set());
    const boxes: Set<string>[] = Array.from({ length: 9 }, () => new Set());

    for (let r = 0; r < 9; r++) {
      for (let c = 0; c < 9; c++) {
        const val = board[r][c];
        if (val === ".") {
          continue;
        }
        // console.log(val);
        const boxIndex = Math.floor(r / 3) * 3 + Math.floor(c / 3);

        if (rows[r].has(val) || cols[c].has(val) || boxes[boxIndex].has(val)) {
          return false;
        }

        rows[r].add(val);
        cols[c].add(val);
        boxes[boxIndex].add(val);
      }
    }
    return true;
  }

  longestConsecutive(nums: number[]): number {
    const checkConsecutive = new Set(nums);
    let longSet = 0;

    for (const num of checkConsecutive) {
      if (!checkConsecutive.has(num - 1)) {
        let currentNum = num;
        let currentLength = 1;

        while (checkConsecutive.has(currentNum + 1)) {
          currentNum += 1;
          currentLength += 1;
        }
        longSet = Math.max(currentNum, currentLength);
      }
    }
    return longSet;
  }

  hasDuplicate(nums: number[]) {
    const uniqueNums: Array<number> = [];

    for (const num of nums) {
      if (!uniqueNums.includes(num)) {
        uniqueNums.push(num);
      } else {
        return true;
      }
    }
    return false;
  }

  isValid(s: string): boolean {
    const stack: string[] = [];
    const pairs: Record<string, string> = {
      ")": "(",
      "]": "[",
      "}": "{",
    };

    for (const char of s) {
      if (char === "[" || char === "(" || char === "{") {
        stack.push(char);
        continue;
      }

      if (stack.length === 0) {
        return false;
      }

      const lastOpen = stack.pop();

      if (lastOpen !== pairs[char]) {
        return false;
      }
    }
    return stack.length === 0;
  }
}

const validParentheses = new SolutionTwo().isValid("[{}()");

// console.log(validParentheses);

// class MinStack {
//   private minStack: number[] = [];
//   private stack: number[] = [];
//   constructor() {}

//   /**
//    * @param {number} val
//    * @return {void}
//    */
//   push(val: number): void {
//     if (this.stack.length === 0) {
//       this.stack.push(val);
//       return;
//     }

//     this.stack.push(val);
//     if (this.minStack.length - 1 < val) {
//       this.minStack.push(val);
//     }
//     console.log(this.minStack);
//   }

//   /**
//    * @return {void}
//    */
//   pop(): void {
//     if (this.stack.length === 0) return;
//     const remove = this.stack.pop();

//     if (remove === this.minStack[this.minStack.length - 1]) {
//       this.stack.pop();
//     }
//   }

//   /**
//    * @return {number}
//    */
//   top(): number {
//     return this.stack[this.stack.length - 1];
//   }

//   /**
//    * @return {number}
//    */
//   getMin(): number {
//     return this.stack[0];
//   }
// }

// const minStack = new MinStack();
// minStack.push(1);
// minStack.push(2);
// minStack.push(0);
// minStack.getMin(); // return 0
// minStack.pop();
// minStack.top(); // return 2
// minStack.getMin();

class SolutionThree {
  /**
   * @param {string[]} tokens
   * @return {number}
   */
  evalRPN(tokens: string[]): number {
    const stack: string[] = [];
    let resultFi = 0;

    for (const key of tokens) {
      if (!isNaN(Number(key))) {
        stack.push(key);
      } else {
        const first = stack.pop();
        const second = stack.pop();

        switch (key) {
          case "+":
            resultFi = Number(first) + Number(second);
            stack.push(String(resultFi));
            break;
          case "*":
            resultFi = Number(first) * Number(second);
            stack.push(String(resultFi));
            break;
          case "-":
            resultFi = Number(first) - Number(second);
            stack.push(String(resultFi));
            break;
          case "/":
            resultFi = Number(first) / Number(second);
            stack.push(String(resultFi));
            break;
        }
      }
    }
    console.log(Math.abs(resultFi));
    return resultFi;
  }
}

const SThree = new SolutionThree();
const evalRpn = SThree.evalRPN(["4", "13", "5", "/", "+"]);
