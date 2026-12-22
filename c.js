export const cCourse = {
  id: 'c',
  name: 'C',
  fullName: 'C Programming Foundations',
  symbol: 'C',
  color: '#818cf8',
  bgGradient: 'linear-gradient(135deg, rgba(129, 140, 248, 0.28), rgba(79, 70, 229, 0.1))',
  accentBar: 'linear-gradient(90deg, #818cf8, #6366f1)',
  category: 'Systems',
  level: 'Intermediate',
  hours: '5 hrs',
  fileName: 'main.c',
  shortDesc: 'Understand how computers really work with fast, foundational C syntax, printf(), loops, and memory.',
  overview:
    'C is the mother of modern systems programming. Operating systems, databases, game engines, and microcontrollers rely on C. Learning its essentials gives you deep clarity about memory and performance.',
  outcomes: [
    'Read and write clean C programs using #include <stdio.h>',
    'Format output accurately with printf() specifiers (%d, %f, %s)',
    'Write fast loops and conditionals with explicit types',
    'Build a temperature converter mini project',
  ],
  lessons: [
    {
      id: 'c-1',
      type: 'lesson',
      title: 'Hello C & printf()',
      duration: '7 min',
      summary: 'Learn the structure of a C program and format text with printf().',
      sections: [
        {
          heading: 'Close to the Hardware',
          paragraphs: [
            'Every C program begins inside main() and includes <stdio.h> so you can use printf() for output.',
            'Format specifiers act as placeholders inside a string: %d for whole integers, %.2f for decimals rounded to 2 places, and %s for strings.',
          ],
          codeTitle: 'main.c',
          code: `#include <stdio.h>

int main() {
  int year = 2026;
  printf("Welcome to C in %d!\\n", year);
  return 0;
}`,
        },
      ],
      starterCode: `#include <stdio.h>

int main() {
  char name[] = "Elena";
  int age = 20;
  float score = 94.5;

  printf("Coder: %s\\n", name);
  printf("Age: %d\\n", age);
  printf("Score: %.1f%%\\n", score);
  return 0;
}`,
    },
    {
      id: 'c-2',
      type: 'lesson',
      title: 'Conditions & Loops in C',
      duration: '8 min',
      summary: 'Control execution cleanly with if/else branches and for loops.',
      sections: [
        {
          heading: 'Fast, Predictable Flow',
          paragraphs: [
            'Just like Java, C uses curly braces {} around blocks and semicolons ; at the end of statements. Returning 0 from main() tells the operating system everything succeeded.',
          ],
          codeTitle: 'loops.c',
          code: `for (int i = 1; i <= 5; i++) {
  printf("Loop iteration %d\\n", i);
}`,
        },
      ],
      starterCode: `#include <stdio.h>

int main() {
  for (int i = 1; i <= 5; i++) {
    printf("Number %d -> Double %d\\n", i, i * 2);
  }

  int battery = 85;
  if (battery > 20) {
    printf("Battery healthy (%d%%)\\n", battery);
  } else {
    printf("Please charge soon!\\n");
  }
  return 0;
}`,
    },
    {
      id: 'c-3',
      type: 'practice',
      title: 'Practice: Format a Sum Report',
      duration: '9 min',
      summary: 'Declare two integers, add them together, and display the result with printf(%d).',
      task: 'Set sum = a + b and print it using printf so the output clearly displays 42.',
      requirements: [
        'Calculate sum using a and b',
        'Use printf() with the %d format specifier',
        'Output contains 42',
      ],
      hint: 'Write: int sum = a + b; printf("Sum = %d\\n", sum);',
      starterCode: `#include <stdio.h>

int main() {
  int a = 19;
  int b = 23;
  // Compute sum and print with %d below
  int sum = 0;
  printf("Sum = %d\\n", sum);
  return 0;
}`,
      solutionCode: `#include <stdio.h>

int main() {
  int a = 19;
  int b = 23;
  int sum = a + b;
  printf("Sum = %d\\n", sum);
  return 0;
}`,
      checks: [
        { type: 'code-includes', value: 'printf(', label: 'Uses printf() function' },
        { type: 'code-includes', value: '%d', label: 'Uses %d integer specifier' },
        { type: 'output-includes', value: '42', label: 'Prints correct sum of 42' },
      ],
    },
    {
      id: 'c-4',
      type: 'lesson',
      title: 'Understanding Memory & Pointers',
      duration: '8 min',
      summary: 'A calm, jargon-free introduction to addresses and pointers in C.',
      sections: [
        {
          heading: 'What Is a Pointer, Really?',
          paragraphs: [
            'Think of computer memory like a long street of numbered mailboxes. Every variable sits inside one mailbox. A pointer simply stores the mailbox number (memory address) instead of the letter inside.',
            'In C, &x gives you the address of variable x, and int *p declares a pointer that can store an integer’s address.',
          ],
          tip: 'You do not need to memorize pointer tricks on day one — just knowing variables live at addresses unlocks how C works!',
        },
      ],
      starterCode: `#include <stdio.h>

int main() {
  int value = 100;
  printf("Value stored: %d\\n", value);
  printf("Think of a pointer as the address of value!\\n");
  return 0;
}`,
    },
    {
      id: 'c-5',
      type: 'quiz',
      title: 'C Fundamentals Quiz',
      duration: '5 min',
      summary: 'Test your recall of printf specifiers, headers, and C program structure.',
      questions: [
        {
          question: 'Which header file provides the printf() function in C?',
          options: ['<math.h>', '<stdio.h>', '<string.h>', '<stdlib.h>'],
          answerIndex: 1,
          explanation: 'stdio.h stands for Standard Input/Output and declares printf() and scanf().',
        },
        {
          question: 'Which printf specifier prints a whole integer (int)?',
          options: ['%s', '%c', '%d', '%f'],
          answerIndex: 2,
          explanation: '%d formats signed decimal integers.',
        },
        {
          question: 'What does return 0; at the end of main() signal?',
          options: ['An error happened', 'The program succeeded', 'Loop again', 'Print zero'],
          answerIndex: 1,
          explanation: 'Exit status 0 tells the operating system the program completed without errors.',
        },
        {
          question: 'In simple terms, what does a pointer store?',
          options: ['A web URL', 'A memory address', 'Only decimal numbers', 'A loop counter'],
          answerIndex: 1,
          explanation: 'Pointers hold the memory address where another variable lives.',
        },
      ],
    },
    {
      id: 'c-6',
      type: 'project',
      title: 'Mini Project: Celsius to Fahrenheit',
      duration: '12 min',
      summary: 'Convert a Celsius temperature to Fahrenheit and print the formatted answer.',
      task: 'Use the formula fahrenheit = (celsius * 9 / 5) + 32 and print the result formatted to one decimal place (%.1f).',
      requirements: [
        'Use float or double for celsius and fahrenheit',
        'Print Fahrenheit using printf() and %.1f (or %.2f)',
        'Output displays 77.0 for 25°C',
      ],
      hint: 'float fahrenheit = (celsius * 9.0 / 5.0) + 32.0; printf("Fahrenheit: %.1f\\n", fahrenheit);',
      starterCode: `#include <stdio.h>

int main() {
  float celsius = 25.0;
  // Convert to Fahrenheit below
  float fahrenheit = 0.0;

  printf("Celsius: %.1f\\n", celsius);
  printf("Fahrenheit: %.1f\\n", fahrenheit);
  return 0;
}`,
      solutionCode: `#include <stdio.h>

int main() {
  float celsius = 25.0;
  float fahrenheit = (celsius * 9.0 / 5.0) + 32.0;

  printf("Celsius: %.1f\\n", celsius);
  printf("Fahrenheit: %.1f\\n", fahrenheit);
  return 0;
}`,
      checks: [
        { type: 'code-includes', value: 'printf(', label: 'Uses printf()' },
        { type: 'code-regex', pattern: '%\\.\\d+f', label: 'Formats float precision' },
        { type: 'output-includes', value: '77.0', label: 'Converts 25°C to 77.0°F' },
      ],
    },
  ],
};
