export const javascriptCourse = {
  id: 'javascript',
  name: 'JavaScript',
  fullName: 'JavaScript Essentials',
  symbol: 'JS',
  color: '#facc15',
  bgGradient: 'linear-gradient(135deg, rgba(250, 204, 21, 0.25), rgba(202, 138, 4, 0.08))',
  accentBar: 'linear-gradient(90deg, #facc15, #f59e0b)',
  category: 'Web',
  level: 'Beginner',
  hours: '4.5 hrs',
  fileName: 'app.js',
  shortDesc: 'Add real logic, variables, functions, loops, and dynamic data to power interactive websites.',
  overview:
    'JavaScript is the programming language of the browser. Once you know variables, conditions, loops, and functions, you can build calculators, games, to-do apps, and full-stack software.',
  outcomes: [
    'Store data safely using let and const variables',
    'Make smart decisions with if / else conditionals',
    'Write reusable functions and work with arrays',
    'Build a tip & bill splitter calculator mini project',
  ],
  lessons: [
    {
      id: 'js-1',
      type: 'lesson',
      title: 'Variables & console.log()',
      duration: '6 min',
      summary: 'Store pieces of information in labeled boxes and print them out.',
      sections: [
        {
          heading: 'Think of Variables as Labeled Boxes',
          paragraphs: [
            'A variable holds a value so you can reuse or update it later. In modern JavaScript, use const when a value will not change, and let when it might change later.',
            'console.log() prints messages to the output panel so you can inspect what your code is thinking.',
          ],
          codeTitle: 'variables.js',
          code: `const studentName = "Sam";
let lessonsCompleted = 3;
lessonsCompleted = lessonsCompleted + 1;

console.log("Hi " + studentName + "!");
console.log("Completed lessons:", lessonsCompleted);`,
          tip: 'Click Run Code to execute real JavaScript directly in your browser!',
        },
      ],
      starterCode: `const studentName = "Sam";
const favoriteLanguage = "JavaScript";
let streakDays = 4;

streakDays += 1;

console.log(\`Welcome back, \${studentName}!\`);
console.log(\`Favorite language: \${favoriteLanguage}\`);
console.log(\`New coding streak: \${streakDays} days\`);`,
    },
    {
      id: 'js-2',
      type: 'lesson',
      title: 'Decisions & Functions',
      duration: '8 min',
      summary: 'Teach your code to make choices with if/else and reuse logic with functions.',
      sections: [
        {
          heading: 'Making Decisions with if / else',
          paragraphs: [
            'Programs become useful when they react differently based on input. Use if to run code when a condition is true, and else as the fallback.',
          ],
          codeTitle: 'functions.js',
          code: `function checkScore(score) {
  if (score >= 70) {
    return "Great job — you passed!";
  } else {
    return "Keep practicing, you got this!";
  }
}

console.log(checkScore(85));`,
        },
      ],
      starterCode: `function greetStudent(name, hour) {
  if (hour < 12) {
    return \`Good morning, \${name}!\`;
  } else if (hour < 18) {
    return \`Good afternoon, \${name}!\`;
  }
  return \`Good evening, \${name}!\`;
}

console.log(greetStudent("Aria", 9));
console.log(greetStudent("Liam", 15));
console.log(greetStudent("Noah", 20));`,
    },
    {
      id: 'js-3',
      type: 'practice',
      title: 'Practice: Even or Odd Checker',
      duration: '9 min',
      summary: 'Write a function that checks whether a number is even or odd.',
      task: 'Complete the function isEvenOrOdd(num) so it returns "Even" for even numbers and "Odd" for odd numbers. Use the modulo operator (%)!',
      requirements: [
        'Define a function named isEvenOrOdd',
        'Use the modulo operator (%) to check divisibility by 2',
        'Print results for at least one even and one odd number',
      ],
      hint: 'A number is even when num % 2 === 0. Return "Even" in that branch and "Odd" otherwise.',
      starterCode: `function isEvenOrOdd(num) {
  // Check if num % 2 === 0
  return "";
}

console.log("4 is:", isEvenOrOdd(4));
console.log("7 is:", isEvenOrOdd(7));
`,
      solutionCode: `function isEvenOrOdd(num) {
  if (num % 2 === 0) {
    return "Even";
  }
  return "Odd";
}

console.log("4 is:", isEvenOrOdd(4));
console.log("7 is:", isEvenOrOdd(7));`,
      checks: [
        { type: 'code-includes', value: 'function isEvenOrOdd', label: 'Defines isEvenOrOdd function' },
        { type: 'code-includes', value: '%', label: 'Uses modulo (%) operator' },
        { type: 'output-includes', value: 'even', label: 'Output contains "Even"' },
        { type: 'output-includes', value: 'odd', label: 'Output contains "Odd"' },
      ],
    },
    {
      id: 'js-4',
      type: 'lesson',
      title: 'Arrays & Loops',
      duration: '8 min',
      summary: 'Store collections of values and repeat work automatically without copy-pasting.',
      sections: [
        {
          heading: 'Working with Lists of Data',
          paragraphs: [
            'An array holds multiple items in order inside square brackets []. Pairing arrays with a for...of loop lets you process 5 items or 5,000 items with the same tiny snippet.',
          ],
          codeTitle: 'arrays.js',
          code: `const languages = ["HTML", "CSS", "JavaScript", "Python"];

for (const lang of languages) {
  console.log("Learning:", lang);
}

console.log("Total languages:", languages.length);`,
        },
      ],
      starterCode: `const scores = [82, 95, 76, 91, 88];
let total = 0;

for (const score of scores) {
  total += score;
}

const average = total / scores.length;
console.log("Scores:", scores);
console.log("Average score:", average.toFixed(1));`,
    },
    {
      id: 'js-5',
      type: 'quiz',
      title: 'JavaScript Logic Quiz',
      duration: '5 min',
      summary: 'Verify your grasp of variables, functions, arrays, and conditionals.',
      questions: [
        {
          question: 'Which keyword creates a variable that should NOT be reassigned?',
          options: ['let', 'const', 'var', 'static'],
          answerIndex: 1,
          explanation: 'const declares a constant binding that cannot be reassigned later.',
        },
        {
          question: 'What does 10 % 3 evaluate to in JavaScript?',
          options: ['3', '1', '0', '3.33'],
          answerIndex: 1,
          explanation: 'The modulo operator (%) returns the remainder after division. 10 divided by 3 leaves remainder 1.',
        },
        {
          question: 'What is the index of the FIRST item in a JavaScript array?',
          options: ['1', '0', '-1', 'first'],
          answerIndex: 1,
          explanation: 'JavaScript arrays are zero-indexed, so arr[0] is the first element.',
        },
        {
          question: 'Which statement sends a value back from a function?',
          options: ['send', 'output', 'return', 'break'],
          answerIndex: 2,
          explanation: 'return exits the function and hands back the computed value to the caller.',
        },
      ],
    },
    {
      id: 'js-6',
      type: 'project',
      title: 'Mini Project: Tip & Bill Splitter',
      duration: '12 min',
      summary: 'Build a real JavaScript function that calculates total bill, tip, and cost per friend.',
      task: 'Write a splitBill(bill, tipPercent, people) function that computes the tip amount, grand total, and per-person share, then logs the formatted summary.',
      requirements: [
        'Define a function named splitBill',
        'Calculate tip amount and per-person share',
        'Log the per-person amount using console.log',
      ],
      hint: 'const tip = bill * (tipPercent / 100); const total = bill + tip; const each = total / people;',
      starterCode: `function splitBill(bill, tipPercent, people) {
  const tip = bill * (tipPercent / 100);
  const total = bill + tip;
  const perPerson = total / people;

  console.log(\`Bill: $\${bill.toFixed(2)}\`);
  console.log(\`Tip (\${tipPercent}%): $\${tip.toFixed(2)}\`);
  console.log(\`Total: $\${total.toFixed(2)}\`);
  // Log the amount per person below!
}

splitBill(84, 15, 4);
`,
      solutionCode: `function splitBill(bill, tipPercent, people) {
  const tip = bill * (tipPercent / 100);
  const total = bill + tip;
  const perPerson = total / people;

  console.log(\`Bill: $\${bill.toFixed(2)}\`);
  console.log(\`Tip (\${tipPercent}%): $\${tip.toFixed(2)}\`);
  console.log(\`Total: $\${total.toFixed(2)}\`);
  console.log(\`Each person pays: $\${perPerson.toFixed(2)}\`);
}

splitBill(84, 15, 4);`,
      checks: [
        { type: 'code-includes', value: 'function splitBill', label: 'Defines splitBill function' },
        { type: 'code-includes', value: 'console.log', label: 'Logs output to console' },
        { type: 'output-includes', value: '24.15', label: 'Calculates correct per-person share ($24.15)' },
      ],
    },
  ],
};
