describe('Check for double letters', () => {
  it('verifies if the string has any consecutive repeated letters', () => {
    const inputString = "Test Automation";
    const lowerStr = inputString.toLowerCase();
    let duplicates = [];

    for (let i = 0; i < lowerStr.length; i++) {
      const char = lowerStr[i];
      if (/[a-z]/.test(char)) {
        if (lowerStr.indexOf(char) !== i && !duplicates.includes(char)) {
          duplicates.push(char);
        }
      }
    }
  })
});

console.log("Duplicate letters:", duplicates);


let s1 = "ABBCDEEEFGHIIIIIJKLLMABBCDEEEFGHIIIIIJKLLM";
let result = s1.replace(/(.)\1+/g, "$1");

console.log(result);

function removeduplicate(str) {
  let result = '';
  for (i = 0; i <= str.length; i++)
    if (str[i] != str[i + 1]) {
      result += str[i];
    }

  return result;
}
console.log(removeDoubleLetters("heelloo"));

///array example

Output: [58, 13, 5, 1]
const arr = [5, 8, 4, 1];
const result = [];
let sum = 0;

for (let i = arr.length - 1; i >= 0; i--) {
  sum += arr[i];
  result[i] = sum;
}
console.log("Output:", result);


//count string

function countSubstring(str, sub) {
  // Handle empty substring (to avoid infinite loop)
  //if (sub.length === 0) return 0;

  let count = 0;
  let pos = 0;

  // Continue searching while matches are found
  while ((pos = str.indexOf(sub, pos)) !== -1) {
    count++;              // Found one match
    pos += sub.length;    // Move past the current match (non-overlapping)
  }

  return count;
}

// 🔽 Example usages
console.log(countSubstring("abcabcabc", "abc"));