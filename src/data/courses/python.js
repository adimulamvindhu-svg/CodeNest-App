export const pythonCourse = {
  id: 'python',
  name: 'Python',
  fullName: 'Python From Scratch',
  symbol: 'Py',
  color: '#3b82f6',
  bgGradient: 'linear-gradient(135deg, rgba(59, 130, 246, 0.28), rgba(34, 211, 238, 0.12))',
  accentBar: 'linear-gradient(90deg, #3b82f6, #22d3ee)',
  category: 'Scripting',
  level: 'Beginner',
  hours: '4 hrs',
  fileName: 'main.py',
  shortDesc: 'Write super-readable code for problem solving, automation, data, and AI using Python.',
  overview:
    'Python reads almost like plain English, making it one of the most popular first programming languages in the world. It powers web backends, automation scripts, data science, and artificial intelligence.',
  outcomes: [
    'Use variables, f-strings, and print() effortlessly',
    'Control flow with clean indentation, if/elif/else, and loops',
    'Organize values inside Python lists and functions',
    'Build a student grade analyzer mini project',
  ],
  lessons: [
    {
      id: 'py-1',
      type: 'lesson',
      title: 'Hello Python & Variables',
      duration: '6 min',
      summary: 'See how clean Python syntax is by printing text and storing values.',
      sections: [
        {
          heading: 'No Semicolons, No Clutter',
          paragraphs: [
            'Python skips curly braces and semicolons. You assign variables directly with = and display output using print().',
            'f-strings (strings starting with f"...") let you drop variables straight inside curly braces.',
          ],
          codeTitle: 'main.py',
          code: `name = "Priya"
age = 19
print(f"Hi, I am {name} and I am {age} years old!")`,
          note: 'CodeNest runs core beginner Python directly inside your browser simulator — edit values and click Run Code to see instant updates!',
        },
      ],
      starterCode: `name = "Priya"
goal = "build smart apps"
hours_per_week = 5

print(f"Hello, {name}!")
print(f"My goal is to {goal}.")
print(f"Study plan: {hours_per_week * 4} hours this month")`,
    },
    {
      id: 'py-2',
      type: 'lesson',
      title: 'Conditionals & For Loops',
      duration: '7 min',
      summary: 'Use indentation to group decisions and repeat actions cleanly.',
      sections: [
        {
          heading: 'Indentation Defines Structure',
          paragraphs: [
            'Instead of braces, Python uses 4 spaces of indentation to show which lines belong inside an if block or a for loop.',
            'range(1, 6) generates the numbers 1, 2, 3, 4, 5 (it stops just before the second number).',
          ],
          codeTitle: 'loops.py',
          code: `for i in range(1, 5):
    print(f"Step {i} complete!")

score = 88
if score >= 80:
    print("Awesome score!")
else:
    print("Keep going!")`,
        },
      ],
      starterCode: `for num in range(1, 6):
    print(f"{num} squared is {num * num}")

temperature = 24
if temperature >= 25:
    print("Warm day — stay hydrated!")
else:
    print("Comfortable coding weather!")`,
    },
    {
      id: 'py-3',
      type: 'practice',
      title: 'Practice: Count Up & Sum',
      duration: '8 min',
      summary: 'Use a for loop with range() to print numbers 1 through 5 and calculate their total.',
      task: 'Loop through range(1, 6), add each number to total, and print the final sum (15).',
      requirements: [
        'Use a for loop with range(1, 6)',
        'Update total inside the loop using +=',
        'Print the final total (15)',
      ],
      hint: 'Inside the loop write total += num, then after the loop print(f"Total: {total}").',
      starterCode: `total = 0

# Loop from 1 to 5 and add each number to total
for num in range(1, 6):
    print(num)

print(f"Total: {total}")
`,
      solutionCode: `total = 0

for num in range(1, 6):
    total += num
    print(num)

print(f"Total: {total}")`,
      checks: [
        { type: 'code-includes', value: 'for ', label: 'Uses a for loop' },
        { type: 'code-includes', value: 'range(1, 6)', label: 'Loops with range(1, 6)' },
        { type: 'output-includes', value: '15', label: 'Prints correct total of 15' },
      ],
    },
    {
      id: 'py-4',
      type: 'lesson',
      title: 'Lists & Simple Functions',
      duration: '8 min',
      summary: 'Store collections in lists and reuse calculations with def functions.',
      sections: [
        {
          heading: 'Reusable Logic with def',
          paragraphs: [
            'Lists wrap items inside square brackets [] and pair nicely with built-ins like len(), sum(), max(), and min(). Functions start with the def keyword.',
          ],
          codeTitle: 'lists_and_defs.py',
          code: `scores = [78, 92, 85, 96]
print("Highest:", max(scores))
print("Average:", sum(scores) / len(scores))

def welcome(user):
    print(f"Welcome to Python, {user}!")

welcome("Dev")`,
        },
      ],
      starterCode: `languages = ["HTML", "CSS", "Python"]
languages.append("JavaScript")

print(f"Languages ({len(languages)}): {languages}")

for lang in languages:
    print(f"- {lang}")`,
    },
    {
      id: 'py-5',
      type: 'quiz',
      title: 'Python Foundations Quiz',
      duration: '5 min',
      summary: 'Check your understanding of Python syntax, indentation, loops, and lists.',
      questions: [
        {
          question: 'How does Python know which lines belong inside an if block or loop?',
          options: ['Curly braces {}', 'Semicolons ;', 'Indentation (spaces)', 'Square brackets []'],
          answerIndex: 2,
          explanation: 'Python uses consistent indentation (typically 4 spaces) to define code blocks.',
        },
        {
          question: 'Which numbers does range(1, 4) produce?',
          options: ['1, 2, 3, 4', '1, 2, 3', '0, 1, 2, 3', '2, 3, 4'],
          answerIndex: 1,
          explanation: 'range(start, stop) includes start and stops just before stop.',
        },
        {
          question: 'Which keyword defines a function in Python?',
          options: ['function', 'fn', 'def', 'func'],
          answerIndex: 2,
          explanation: 'Functions in Python are declared using def function_name():',
        },
        {
          question: 'What does len([10, 20, 30]) return?',
          options: ['30', '2', '3', '60'],
          answerIndex: 2,
          explanation: 'len() returns the number of items in a list or string.',
        },
      ],
    },
    {
      id: 'py-6',
      type: 'project',
      title: 'Mini Project: Grade Analyzer',
      duration: '12 min',
      summary: 'Analyze a list of exam scores to report total, highest, and average grade.',
      task: 'Calculate the sum, highest score, and average from the scores list, then print a clear pass/review message.',
      requirements: [
        'Use sum() and len() to compute average',
        'Use max() to display the highest score',
        'Print the computed average (88)',
      ],
      hint: 'average = sum(scores) / len(scores) and print(f"Average: {average}")',
      starterCode: `scores = [84, 92, 78, 96, 90]
total = sum(scores)
highest = max(scores)
# Calculate average below
average = 0

print(f"Total points: {total}")
print(f"Highest score: {highest}")
print(f"Average score: {average}")

if average >= 80:
    print("Status: Honor Roll!")
else:
    print("Status: Keep practicing!")
`,
      solutionCode: `scores = [84, 92, 78, 96, 90]
total = sum(scores)
highest = max(scores)
average = sum(scores) / len(scores)

print(f"Total points: {total}")
print(f"Highest score: {highest}")
print(f"Average score: {average}")

if average >= 80:
    print("Status: Honor Roll!")
else:
    print("Status: Keep practicing!")`,
      checks: [
        { type: 'code-includes', value: 'sum(', label: 'Uses sum() built-in' },
        { type: 'code-includes', value: 'len(', label: 'Uses len() built-in' },
        { type: 'code-includes', value: 'max(', label: 'Uses max() built-in' },
        { type: 'output-includes', value: '88', label: 'Calculates average score of 88' },
      ],
    },
  ],
};
