export const javaCourse = {
  id: 'java',
  name: 'Java',
  fullName: 'Java Programming Core',
  symbol: 'Jv',
  color: '#fb7185',
  bgGradient: 'linear-gradient(135deg, rgba(251, 113, 133, 0.28), rgba(225, 29, 72, 0.1))',
  accentBar: 'linear-gradient(90deg, #fb7185, #f97316)',
  category: 'Systems',
  level: 'Beginner',
  hours: '5 hrs',
  fileName: 'Main.java',
  shortDesc: 'Master strongly typed code, classes, loops, and object-oriented thinking used in enterprise & Android.',
  overview:
    'Java is a reliable, object-oriented language known for "write once, run anywhere." Learning Java builds rock-solid software engineering habits that transfer easily to C#, Kotlin, and TypeScript.',
  outcomes: [
    'Understand Java classes, main(), and static types',
    'Declare int, double, String, and boolean variables cleanly',
    'Write structured if/else decisions and for loops',
    'Build a student XP & level tracker mini project',
  ],
  lessons: [
    {
      id: 'java-1',
      type: 'lesson',
      title: 'Hello World & Types',
      duration: '7 min',
      summary: 'Learn why every Java program lives inside a class and declares variable types.',
      sections: [
        {
          heading: 'Strong Typing Explained',
          paragraphs: [
            'Unlike Python or JavaScript, Java asks you to declare what kind of data each variable holds — like int for whole numbers, double for decimals, and String for text.',
            'Catching type mismatches early helps big teams avoid silly bugs.',
          ],
          codeTitle: 'Main.java',
          code: `public class Main {
  public static void main(String[] args) {
    String name = "Rohan";
    int level = 2;
    System.out.println("Welcome, " + name + "!");
    System.out.println("Current level: " + level);
  }
}`,
        },
      ],
      starterCode: `public class Main {
  public static void main(String[] args) {
    String student = "Rohan";
    int lessons = 5;
    double progress = 83.5;

    System.out.println("Hello from Java, " + student + "!");
    System.out.println("Lessons finished: " + lessons);
    System.out.println("Progress: " + progress + "%");
  }
}`,
    },
    {
      id: 'java-2',
      type: 'lesson',
      title: 'Conditionals & For Loops',
      duration: '8 min',
      summary: 'Repeat tasks cleanly and branch logic using classic C-style loops.',
      sections: [
        {
          heading: 'Anatomy of a Java for Loop',
          paragraphs: [
            'A for loop packs three pieces inside parentheses: where to start (int i = 1), when to keep going (i <= 5), and how to step (i++).',
          ],
          codeTitle: 'LoopDemo.java',
          code: `for (int i = 1; i <= 5; i++) {
  System.out.println("Countdown step: " + i);
}`,
        },
      ],
      starterCode: `public class Main {
  public static void main(String[] args) {
    int score = 92;

    if (score >= 90) {
      System.out.println("Grade: A — Outstanding!");
    } else {
      System.out.println("Grade: B — Great progress!");
    }

    for (int i = 1; i <= 4; i++) {
      System.out.println("Practice round #" + i);
    }
  }
}`,
    },
    {
      id: 'java-3',
      type: 'practice',
      title: 'Practice: Multiplication Row',
      duration: '9 min',
      summary: 'Print the first 5 multiples of 3 using a Java for loop.',
      task: 'Write a for loop from i = 1 to i <= 5 that prints 3 * i using System.out.println.',
      requirements: [
        'Use a for loop running from 1 to 5',
        'Print each multiple using System.out.println',
        'Output should include 15 (3 * 5)',
      ],
      hint: 'Inside the loop body write: System.out.println("3 x " + i + " = " + (3 * i));',
      starterCode: `public class Main {
  public static void main(String[] args) {
    int base = 3;
    // Write your for loop from 1 to 5 below
    System.out.println("Multiples of " + base + ":");
  }
}`,
      solutionCode: `public class Main {
  public static void main(String[] args) {
    int base = 3;
    System.out.println("Multiples of " + base + ":");
    for (int i = 1; i <= 5; i++) {
      System.out.println(base + " x " + i + " = " + (base * i));
    }
  }
}`,
      checks: [
        { type: 'code-includes', value: 'for (', label: 'Uses a Java for loop' },
        { type: 'code-includes', value: 'System.out.println', label: 'Prints using System.out.println' },
        { type: 'output-includes', value: '15', label: 'Output includes 15 (3 x 5)' },
      ],
    },
    {
      id: 'java-4',
      type: 'lesson',
      title: 'Thinking in Objects',
      duration: '8 min',
      summary: 'Understand how classes act as blueprints for real-world things.',
      sections: [
        {
          heading: 'Blueprints & Objects',
          paragraphs: [
            'In Object-Oriented Programming (OOP), a class is like a blueprint for a car or student profile. Every object built from that class has fields (data) and methods (actions).',
          ],
          bullets: [
            'Fields store data such as String title and int completed.',
            'Methods perform actions such as startCourse() or printSummary().',
            'Encapsulation keeps related data and behavior neatly grouped together.',
          ],
        },
      ],
      starterCode: `public class Main {
  public static void main(String[] args) {
    String course = "Java Core";
    int totalLessons = 6;
    int done = 4;
    int remaining = totalLessons - done;

    System.out.println("Course: " + course);
    System.out.println("Remaining lessons: " + remaining);
  }
}`,
    },
    {
      id: 'java-5',
      type: 'quiz',
      title: 'Java Core Quiz',
      duration: '5 min',
      summary: 'Check your mastery of Java types, classes, loops, and printing.',
      questions: [
        {
          question: 'Which data type stores a whole number like 42 in Java?',
          options: ['String', 'int', 'boolean', 'char'],
          answerIndex: 1,
          explanation: 'int holds 32-bit whole numbers without decimals.',
        },
        {
          question: 'Which statement prints text followed by a new line in Java?',
          options: ['console.log()', 'print()', 'System.out.println()', 'echo()'],
          answerIndex: 2,
          explanation: 'System.out.println() writes output and moves to the next line.',
        },
        {
          question: 'Every Java application starts running inside which method?',
          options: ['start()', 'init()', 'main()', 'run()'],
          answerIndex: 2,
          explanation: 'The JVM looks for public static void main(String[] args) as the entry point.',
        },
        {
          question: 'In Java, what ends almost every single statement?',
          options: ['A colon :', 'A semicolon ;', 'A period .', 'A comma ,'],
          answerIndex: 1,
          explanation: 'Semicolons terminate statements in Java, C, and C++.',
        },
      ],
    },
    {
      id: 'java-6',
      type: 'project',
      title: 'Mini Project: XP & Rank Calculator',
      duration: '12 min',
      summary: 'Compute a student’s total XP from lessons and quizzes, then print their coder rank.',
      task: 'Calculate totalXP = (lessons * 50) + (quizzes * 30), print it, and display a rank message using an if / else check.',
      requirements: [
        'Declare int variables for lessons, quizzes, and totalXP',
        'Print the computed totalXP (360 for 6 lessons and 2 quizzes)',
        'Use if/else to print a rank label',
      ],
      hint: 'int totalXP = (lessons * 50) + (quizzes * 30); if (totalXP >= 300) { ... }',
      starterCode: `public class Main {
  public static void main(String[] args) {
    int lessons = 6;
    int quizzes = 2;
    // Compute totalXP below
    int totalXP = 0;

    System.out.println("Total XP: " + totalXP);

    if (totalXP >= 300) {
      System.out.println("Rank: Rising Builder");
    } else {
      System.out.println("Rank: Starter");
    }
  }
}`,
      solutionCode: `public class Main {
  public static void main(String[] args) {
    int lessons = 6;
    int quizzes = 2;
    int totalXP = (lessons * 50) + (quizzes * 30);

    System.out.println("Total XP: " + totalXP);

    if (totalXP >= 300) {
      System.out.println("Rank: Rising Builder");
    } else {
      System.out.println("Rank: Starter");
    }
  }
}`,
      checks: [
        { type: 'code-includes', value: 'int totalXP', label: 'Declares int totalXP variable' },
        { type: 'code-includes', value: 'if (', label: 'Uses if/else rank decision' },
        { type: 'output-includes', value: '360', label: 'Outputs correct total XP of 360' },
      ],
    },
  ],
};
