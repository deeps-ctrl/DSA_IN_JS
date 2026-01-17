// Leetcode Url - https://leetcode.com/problems/reverse-string/description/

// Akshay Solution
var reverseString = function (s) {
  let len = s.length;
  let halfLen = Math.floor(len / 2);

  for (let i = 0; i < halfLen; i++) {
    let temp = s[i];
    s[i] = s[len - i - 1];
    s[len - i - 1] = temp;
  }
};

// My solution
var reverseString = function (s) {
  let startPointer = 0;
  let endPointer = s.length - 1;
  while (startPointer < endPointer) {
    let val = s[startPointer];
    s[startPointer] = s[endPointer];
    s[endPointer] = val;
    startPointer += 1;
    endPointer -= 1;
  }
};
