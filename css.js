export const cssCourse = {
  id: 'css',
  name: 'CSS',
  fullName: 'CSS3 Styling & Layout',
  symbol: '{}',
  color: '#38bdf8',
  bgGradient: 'linear-gradient(135deg, rgba(56, 189, 248, 0.28), rgba(37, 99, 235, 0.1))',
  accentBar: 'linear-gradient(90deg, #38bdf8, #818cf8)',
  category: 'Web',
  level: 'Beginner',
  hours: '3.5 hrs',
  fileName: 'styles.css',
  shortDesc: 'Design crisp layouts, color palettes, typography, Flexbox alignment, and smooth hover animations.',
  overview:
    'CSS (Cascading Style Sheets) turns plain HTML into polished, modern interfaces. Learn the box model, gradients, Flexbox, Grid, and clean visual spacing with live previews.',
  outcomes: [
    'Target elements with selectors, classes, and pseudo-classes',
    'Control spacing effortlessly using padding, border, and margin',
    'Align cards and navbars cleanly with Flexbox',
    'Style a modern dark-mode profile card mini project',
  ],
  lessons: [
    {
      id: 'css-1',
      type: 'lesson',
      title: 'Colors, Fonts & Selectors',
      duration: '6 min',
      summary: 'See how CSS rules attach visual styles to HTML elements.',
      sections: [
        {
          heading: 'Anatomy of a CSS Rule',
          paragraphs: [
            'Every CSS rule has a selector (which element to style) and a declaration block wrapped in curly braces {}. Inside, each line pairs a property with a value.',
          ],
          codeTitle: 'styles.css',
          code: `.card {
  background: #0f172a;
  color: #f8fafc;
  padding: 24px;
  border-radius: 14px;
}`,
          bullets: [
            'Element selectors target tags directly (h1, p, button).',
            'Class selectors start with a dot (.card, .btn) and can be reused anywhere.',
            'ID selectors start with # (#hero) for a single unique element.',
          ],
        },
      ],
      previewHtml: `<div class="card">
  <h1>Hello CSS!</h1>
  <p>Change the colors, padding, or radius in the editor and click Run Code.</p>
  <button class="btn">Try Hovering</button>
</div>`,
      starterCode: `.card {
  background: linear-gradient(135deg, #1e1b4b, #0f172a);
  color: #f1f5f9;
  padding: 28px;
  border-radius: 16px;
  border: 1px solid #6366f1;
}

h1 {
  color: #a78bfa;
  margin-bottom: 8px;
}

.btn {
  margin-top: 12px;
  background: #3b82f6;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
}`,
    },
    {
      id: 'css-2',
      type: 'lesson',
      title: 'The Box Model & Spacing',
      duration: '7 min',
      summary: 'Master margin, border, padding, and content — the secret to clean layouts.',
      sections: [
        {
          heading: 'Every Element Is a Box',
          paragraphs: [
            'In CSS, browsers draw every element as a rectangular box made of four layers from inside out: Content → Padding → Border → Margin.',
            'Padding creates breathing room inside a card. Margin pushes other elements away outside the card.',
          ],
          tip: 'Think of a framed photo: the white mat is padding, the wooden frame is border, and the space on the wall between frames is margin.',
          codeTitle: 'box-model.css',
          code: `.box {
  padding: 20px;          /* Inside space */
  border: 2px solid #8b5cf6;
  margin-bottom: 16px;    /* Outside space */
  border-radius: 12px;
}`,
        },
      ],
      previewHtml: `<div class="box one">Box One — padding + border + margin</div>
<div class="box two">Box Two — clean breathing room!</div>`,
      starterCode: `.box {
  padding: 18px 22px;
  border: 2px solid #38bdf8;
  border-radius: 12px;
  margin-bottom: 14px;
  font-weight: 600;
}

.one {
  background: #eff6ff;
  color: #1e3a8a;
}

.two {
  background: #f5f3ff;
  color: #4c1d95;
  border-color: #8b5cf6;
}`,
    },
    {
      id: 'css-3',
      type: 'practice',
      title: 'Practice: Center with Flexbox',
      duration: '8 min',
      summary: 'Turn a vertical stack of badges into a sleek, centered horizontal row.',
      task: 'Use Flexbox on .row to display the three pill badges side-by-side with spacing between them.',
      requirements: [
        'Add display: flex to .row',
        'Use gap to create space between items',
        'Align items nicely using justify-content',
      ],
      hint: 'Inside .row { ... }, add display: flex; gap: 12px; justify-content: center;',
      previewHtml: `<div class="row">
  <span class="pill">HTML</span>
  <span class="pill">CSS</span>
  <span class="pill">JS</span>
</div>`,
      starterCode: `.row {
  padding: 24px;
  background: #0f172a;
  border-radius: 14px;
  /* Add Flexbox rules here */
}

.pill {
  background: #7c3aed;
  color: white;
  padding: 8px 18px;
  border-radius: 999px;
  font-weight: 700;
  font-size: 14px;
}`,
      solutionCode: `.row {
  padding: 24px;
  background: #0f172a;
  border-radius: 14px;
  display: flex;
  gap: 12px;
  justify-content: center;
  align-items: center;
}

.pill {
  background: #7c3aed;
  color: white;
  padding: 8px 18px;
  border-radius: 999px;
  font-weight: 700;
  font-size: 14px;
}`,
      checks: [
        { type: 'code-regex', pattern: 'display\\s*:\\s*flex', label: 'Uses display: flex' },
        { type: 'code-regex', pattern: 'gap\\s*:', label: 'Uses gap for spacing' },
        { type: 'code-regex', pattern: 'justify-content\\s*:', label: 'Sets justify-content alignment' },
      ],
    },
    {
      id: 'css-4',
      type: 'lesson',
      title: 'Transitions & Hover States',
      duration: '7 min',
      summary: 'Make buttons and cards feel responsive with smooth CSS animations.',
      sections: [
        {
          heading: 'Bringing Interfaces to Life',
          paragraphs: [
            'The :hover pseudo-class activates styles while a user moves their mouse over an element. Pairing it with transition creates silky motion instead of jarring jumps.',
          ],
          codeTitle: 'hover.css',
          code: `.cta {
  transition: transform 200ms ease, box-shadow 200ms ease;
}

.cta:hover {
  transform: translateY(-3px);
  box-shadow: 0 12px 24px rgba(124, 58, 237, 0.35);
}`,
        },
      ],
      previewHtml: `<div class="stage">
  <button class="cta">Hover Over Me</button>
</div>`,
      starterCode: `.stage {
  padding: 40px;
  background: #070b18;
  border-radius: 14px;
  text-align: center;
}

.cta {
  background: linear-gradient(135deg, #8b5cf6, #3b82f6);
  color: white;
  border: none;
  padding: 14px 28px;
  border-radius: 12px;
  font-size: 15px;
  font-weight: 700;
  cursor: pointer;
  transition: transform 200ms ease, box-shadow 200ms ease;
}

.cta:hover {
  transform: translateY(-4px);
  box-shadow: 0 14px 28px rgba(59, 130, 246, 0.45);
}`,
    },
    {
      id: 'css-5',
      type: 'quiz',
      title: 'CSS Layout & Style Quiz',
      duration: '5 min',
      summary: 'Check your understanding of selectors, box model spacing, and Flexbox.',
      questions: [
        {
          question: 'Which symbol targets a CSS class named "card"?',
          options: ['#card', '.card', '@card', '*card'],
          answerIndex: 1,
          explanation: 'Class selectors always start with a dot (.). The # symbol targets IDs.',
        },
        {
          question: 'Which property adds space INSIDE a box between its content and border?',
          options: ['margin', 'padding', 'gap', 'spacing'],
          answerIndex: 1,
          explanation: 'Padding sits inside the border, while margin sits outside the border.',
        },
        {
          question: 'Which property activates Flexbox layout on a container?',
          options: ['layout: flex', 'position: flex', 'display: flex', 'flex: container'],
          answerIndex: 2,
          explanation: 'display: flex turns an element into a flex container for its direct children.',
        },
        {
          question: 'What does border-radius: 999px create on a button?',
          options: ['Sharp square corners', 'A pill-shaped button', 'A dashed outline', 'A transparent background'],
          answerIndex: 1,
          explanation: 'Large border-radius values round the left and right edges into a smooth pill shape.',
        },
      ],
    },
    {
      id: 'css-6',
      type: 'project',
      title: 'Mini Project: Dark Neon Badge Card',
      duration: '12 min',
      summary: 'Design a sleek dark-navy student profile card with gradients, rounded corners, and a hover lift.',
      task: 'Style the provided HTML profile card so it looks like a polished CodeNest card with a dark background, border-radius, gradient button, and hover animation.',
      requirements: [
        'Style .profile with a dark background color or gradient',
        'Round corners using border-radius',
        'Add smooth hover effect on .follow-btn using :hover and transition',
      ],
      hint: 'Give .profile background: #0f172a; color: #f8fafc; padding: 28px; border-radius: 18px; and add .follow-btn:hover { transform: translateY(-2px); }',
      previewHtml: `<div class="profile">
  <div class="avatar">CN</div>
  <h2>Jordan Lee</h2>
  <p>Learning web dev & Python on CodeNest.</p>
  <button class="follow-btn">Start Following</button>
</div>`,
      starterCode: `.profile {
  max-width: 320px;
  padding: 24px;
  text-align: center;
  /* Add dark background, light text, and border-radius */
}

.avatar {
  width: 56px;
  height: 56px;
  margin: 0 auto 12px;
  border-radius: 14px;
  background: linear-gradient(135deg, #8b5cf6, #3b82f6);
  color: white;
  font-weight: 800;
  display: flex;
  align-items: center;
  justify-content: center;
}

.follow-btn {
  margin-top: 14px;
  padding: 10px 22px;
  border: none;
  border-radius: 10px;
  background: #3b82f6;
  color: white;
  font-weight: 600;
  cursor: pointer;
}
/* Add transition and :hover style below */
`,
      solutionCode: `.profile {
  max-width: 320px;
  margin: 0 auto;
  padding: 28px;
  text-align: center;
  background: linear-gradient(160deg, #131c36, #070b18);
  color: #f1f5f9;
  border-radius: 18px;
  border: 1px solid rgba(139, 92, 246, 0.4);
  box-shadow: 0 18px 36px rgba(2, 6, 23, 0.45);
}

.avatar {
  width: 56px;
  height: 56px;
  margin: 0 auto 12px;
  border-radius: 14px;
  background: linear-gradient(135deg, #8b5cf6, #3b82f6);
  color: white;
  font-weight: 800;
  display: flex;
  align-items: center;
  justify-content: center;
}

.follow-btn {
  margin-top: 14px;
  padding: 11px 24px;
  border: none;
  border-radius: 10px;
  background: linear-gradient(135deg, #7c3aed, #3b82f6);
  color: white;
  font-weight: 600;
  cursor: pointer;
  transition: transform 180ms ease, box-shadow 180ms ease;
}

.follow-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(124, 58, 237, 0.4);
}`,
      checks: [
        { type: 'code-regex', pattern: 'background(-color)?\\s*:', label: 'Sets background color or gradient' },
        { type: 'code-regex', pattern: 'border-radius\\s*:', label: 'Rounds corners with border-radius' },
        { type: 'code-includes', value: 'transition', label: 'Includes smooth CSS transition' },
        { type: 'code-includes', value: ':hover', label: 'Adds interactive :hover state' },
      ],
    },
  ],
};
