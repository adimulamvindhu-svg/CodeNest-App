export const cppCourse = {
  id: 'cpp',
  name: 'C++',
  fullName: 'Modern C++ Essentials',
  symbol: 'C++',
  color: '#a855f7',
  bgGradient: 'linear-gradient(135deg, rgba(168, 85, 247, 0.3), rgba(59, 130, 246, 0.14))',
  accentBar: 'linear-gradient(90deg, #a855f7, #3b82f6)',
  category: 'Systems',
  level: 'Intermediate',
  hours: '5.5 hrs',
  fileName: 'main.cpp',
  shortDesc: 'Level up with C++ speed, cout streams, vectors, and clean object-oriented problem solving.',
  overview:
    'C++ blends C-level performance with high-level tools like strings, vectors, and classes. It is a favorite for competitive programming, game development, graphics, and high-speed engines.',
  outcomes: [
    'Print output smoothly using std::cout and <<',
    'Work with modern string, int, double, and bool types',
    'Use for loops and conditionals for algorithmic thinking',
    'Build a study timer XP & pace estimator mini project',
  ],
  lessons: [
    {
      id: 'cpp-1',
      type: 'lesson',
      title: 'Hello C++ & cout Streams',
      duration: '7 min',
      summary: 'See how C++ replaces printf() with readable output streams.',
      sections: [
        {
          heading: 'Readable Output with cout',
          paragraphs: [
            'In C++, you include <iostream> and chain values straight into cout using the << operator. Adding endl ends the line neatly.',
          ],
          codeTitle: 'main.cpp',
          code: `#include <iostream>
using namespace std;

int main() {
  string name = "Kai";
  cout << "Welcome to C++, " << name << "!" << endl;
  return 0;
}`,
        },
      ],
      starterCode: `#include <iostream>
using namespace std;

int main() {
  string name = "Kai";
  int problemsSolved = 12;

  cout << "Coder: " << name << endl;
  cout << "Problems solved: " << problemsSolved << endl;
  cout << "Keep building momentum!" << endl;
  return 0;
}`,
    },
    {
      id: 'cpp-2',
      type: 'lesson',
      title: 'Conditionals & Loops',
      duration: '8 min',
      summary: 'Write fast algorithmic loops and make clean decisions in C++.',
      sections: [
        {
          heading: 'Fast Algorithmic Thinking',
          paragraphs: [
            'Loops in C++ run at blazing speed, which is why competitive programmers love it for solving math, search, and simulation problems.',
          ],
          codeTitle: 'loops.cpp',
          code: `for (int i = 1; i <= 5; i++) {
  cout << "Square of " << i << " = " << i * i << endl;
}`,
        },
      ],
      starterCode: `#include <iostream>
using namespace std;

int main() {
  int energy = 90;

  if (energy >= 70) {
    cout << "Ready for a coding sprint!" << endl;
  } else {
    cout << "Take a short water break first." << endl;
  }

  for (int i = 1; i <= 5; i++) {
    cout << i << " squared = " << i * i << endl;
  }
  return 0;
}`,
    },
    {
      id: 'cpp-3',
      type: 'practice',
      title: 'Practice: Print a Rocket Countdown',
      duration: '8 min',
      summary: 'Write a reverse for loop counting down from 5 to 1 followed by "Liftoff!".',
      task: 'Use a for loop starting at i = 5 down to i >= 1 (with i--) and print each number, then print "Liftoff!".',
      requirements: [
        'Use a reverse for loop (i--)',
        'Print using cout <<',
        'Include "Liftoff!" in the output',
      ],
      hint: 'for (int i = 5; i >= 1; i--) { cout << i << endl; }',
      starterCode: `#include <iostream>
using namespace std;

int main() {
  // Count down from 5 to 1 using i--
  cout << "Preparing launch..." << endl;

  cout << "Liftoff!" << endl;
  return 0;
}`,
      solutionCode: `#include <iostream>
using namespace std;

int main() {
  cout << "Preparing launch..." << endl;
  for (int i = 5; i >= 1; i--) {
    cout << i << endl;
  }
  cout << "Liftoff!" << endl;
  return 0;
}`,
      checks: [
        { type: 'code-includes', value: 'i--', label: 'Counts down with i--' },
        { type: 'code-includes', value: 'cout', label: 'Prints with cout stream' },
        { type: 'output-includes', value: 'liftoff', label: 'Output contains "Liftoff!"' },
      ],
    },
    {
      id: 'cpp-4',
      type: 'lesson',
      title: 'Vectors & Modern C++ Habits',
      duration: '8 min',
      summary: 'Why C++ developers prefer std::vector over fixed-size arrays.',
      sections: [
        {
          heading: 'Dynamic Lists with std::vector',
          paragraphs: [
            'A traditional C array has a fixed size forever. std::vector grows dynamically as you add items and knows its own .size() automatically — much safer and easier for beginners!',
          ],
          codeTitle: 'vectors.cpp',
          code: `vector<int> scores = {85, 92, 78, 95};
cout << "Count: " << scores.size() << endl;`,
        },
      ],
      starterCode: `#include <iostream>
using namespace std;

int main() {
  vector<int> scores = {85, 92, 78, 95};
  cout << "Total exam scores tracked: " << scores.size() << endl;
  return 0;
}`,
    },
    {
      id: 'cpp-5',
      type: 'quiz',
      title: 'Modern C++ Quiz',
      duration: '5 min',
      summary: 'Review streams, loops, vectors, and C++ fundamentals.',
      questions: [
        {
          question: 'Which header file enables cout in C++?',
          options: ['<stdio.h>', '<iostream>', '<output>', '<console>'],
          answerIndex: 1,
          explanation: '<iostream> defines standard input/output streams like cin and cout.',
        },
        {
          question: 'Which operator sends values to cout?',
          options: ['>>', '<<', '->', '::'],
          answerIndex: 1,
          explanation: 'The insertion operator (<<) sends values into the output stream.',
        },
        {
          question: 'Why is std::vector preferred over raw C arrays for beginners?',
          options: [
            'It can only hold strings',
            'It resizes dynamically and tracks its own size()',
            'It does not require types',
            'It replaces main()',
          ],
          answerIndex: 1,
          explanation: 'std::vector manages memory automatically and knows its current length.',
        },
        {
          question: 'Which field is C++ especially famous for?',
          options: [
            'Styling HTML buttons',
            'Game engines and high-performance systems',
            'Replacing CSS Flexbox',
            'Editing spreadsheets only',
          ],
          answerIndex: 1,
          explanation: 'C++ excels where speed and fine control matter: games, engines, compilers, and embedded software.',
        },
      ],
    },
    {
      id: 'cpp-6',
      type: 'project',
      title: 'Mini Project: Study Pace Estimator',
      duration: '12 min',
      summary: 'Estimate how many days it takes to finish a coding curriculum given lessons and daily pace.',
      task: 'Calculate totalDays = totalLessons / lessonsPerDay, print the result using cout, and print a motivating schedule message.',
      requirements: [
        'Declare int variables for totalLessons, lessonsPerDay, and totalDays',
        'Use cout << to display the estimated days (14)',
        'Include an if/else pace feedback message',
      ],
      hint: 'int totalDays = totalLessons / lessonsPerDay; cout << "Estimated days: " << totalDays << endl;',
      starterCode: `#include <iostream>
using namespace std;

int main() {
  int totalLessons = 42;
  int lessonsPerDay = 3;
  // Compute totalDays below
  int totalDays = 0;

  cout << "Lessons to learn: " << totalLessons << endl;
  cout << "Estimated days: " << totalDays << endl;

  if (totalDays <= 14) {
    cout << "Great pace — finish in two weeks!" << endl;
  } else {
    cout << "Steady progress wins!" << endl;
  }
  return 0;
}`,
      solutionCode: `#include <iostream>
using namespace std;

int main() {
  int totalLessons = 42;
  int lessonsPerDay = 3;
  int totalDays = totalLessons / lessonsPerDay;

  cout << "Lessons to learn: " << totalLessons << endl;
  cout << "Estimated days: " << totalDays << endl;

  if (totalDays <= 14) {
    cout << "Great pace — finish in two weeks!" << endl;
  } else {
    cout << "Steady progress wins!" << endl;
  }
  return 0;
}`,
      checks: [
        { type: 'code-includes', value: 'cout', label: 'Uses cout output stream' },
        { type: 'code-includes', value: 'if (', label: 'Includes pace check with if/else' },
        { type: 'output-includes', value: '14', label: 'Calculates 14 days correctly' },
      ],
    },
  ],
};
