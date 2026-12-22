export const htmlCourse = {
  id: 'html',
  name: 'HTML',
  fullName: 'HTML5 Foundations',
  symbol: '</>',
  color: '#f97316',
  bgGradient: 'linear-gradient(135deg, rgba(249, 115, 22, 0.28), rgba(234, 88, 12, 0.08))',
  accentBar: 'linear-gradient(90deg, #f97316, #fb923c)',
  category: 'Web',
  level: 'Beginner',
  hours: '3 hrs',
  fileName: 'index.html',
  shortDesc: 'Structure real webpages with headings, text, links, lists, forms, and semantic tags from scratch.',
  overview:
    'HTML (HyperText Markup Language) is the skeleton of every website on the internet. If you have never written a single line of code, HTML is the friendliest and most rewarding place to start because you can see your work immediately.',
  outcomes: [
    'Understand how tags, elements, and attributes build a webpage',
    'Create structured headings, paragraphs, lists, and clickable links',
    'Build clean semantic layouts and beginner-friendly forms',
    'Ship a personal profile card webpage as your mini project',
  ],
  lessons: [
    {
      id: 'html-1',
      type: 'lesson',
      title: 'Your Very First Webpage',
      duration: '6 min',
      summary: 'Learn what HTML tags are and write your first heading and paragraph.',
      sections: [
        {
          heading: 'What is HTML?',
          paragraphs: [
            'Think of a website like a house. HTML is the framing — the walls, doors, and rooms that give everything structure. Later, CSS adds paint and style, and JavaScript turns on the lights and switches.',
            'In HTML, you wrap content inside tags written with angle brackets, like <h1> and </h1>. Most tags come in a pair: an opening tag and a closing tag with a forward slash.',
          ],
          bullets: [
            '<h1> to <h6> create headings from largest to smallest.',
            '<p> creates a clean paragraph of regular text.',
            '<strong> highlights important words in bold.',
            '<em> adds emphasis in italics.',
          ],
        },
        {
          heading: 'Syntax Example',
          codeTitle: 'index.html',
          code: `<h1>Welcome to CodeNest</h1>
<p>I just wrote my <strong>very first</strong> line of HTML!</p>
<h2>What I am learning</h2>
<p>Web development starts with simple, readable tags.</p>`,
          tip: 'Hit "Run Code" in the editor on the right to see your HTML rendered live inside the preview window.',
        },
      ],
      starterCode: `<h1>Hello, I'm learning to code!</h1>
<p>My name is <strong>Alex</strong>, and this is my first webpage.</p>
<h2>Why I started</h2>
<p>I want to build <em>awesome websites</em> from scratch.</p>`,
    },
    {
      id: 'html-2',
      type: 'lesson',
      title: 'Lists, Links & Buttons',
      duration: '7 min',
      summary: 'Organize ideas using bulleted or numbered lists and link pages together.',
      sections: [
        {
          heading: 'Grouping Items with Lists',
          paragraphs: [
            'Whenever you want to show a menu, checklist, or step-by-step recipe, HTML lists keep things clean and accessible.',
            'Use <ul> for an unordered (bulleted) list and <ol> for an ordered (numbered) list. Each item inside goes inside an <li> tag.',
          ],
          codeTitle: 'lists-and-links.html',
          code: `<h2>My Learning Goals</h2>
<ul>
  <li>Master HTML basics</li>
  <li>Style pages with CSS</li>
  <li>Build interactive apps with JS</li>
</ul>

<a href="#next">Jump to next section</a>`,
        },
        {
          heading: 'Attributes Add Extra Power',
          paragraphs: [
            'Attributes sit inside an opening tag to give the browser extra instructions. For example, the href attribute on an <a> tag tells the browser where the link goes.',
          ],
          note: 'Always wrap attribute values in double quotes, like href="https://example.com".',
        },
      ],
      starterCode: `<h2>My Top 3 Coding Goals</h2>
<ol>
  <li>Build a personal portfolio page</li>
  <li>Create a JavaScript quiz game</li>
  <li>Solve my first Python challenge</li>
</ol>

<p>Ready for more? <a href="https://developer.mozilla.org" target="_blank">Read MDN Web Docs</a></p>
<button>Keep Going!</button>`,
    },
    {
      id: 'html-3',
      type: 'practice',
      title: 'Practice: Build a Bio Section',
      duration: '8 min',
      summary: 'Put headings, paragraphs, and a list together to introduce yourself.',
      task: 'Write HTML that introduces yourself as a new developer. Complete all three requirements below and click "Check Solution".',
      requirements: [
        'Include a main heading using an <h1> tag',
        'Write at least one paragraph using <p>',
        'Create a bulleted list (<ul>) containing at least 2 <li> items',
      ],
      hint: 'Start with <h1>Your Name</h1>, then add <p>...</p>, and finally <ul><li>Goal 1</li><li>Goal 2</li></ul>.',
      starterCode: `<!-- Create your developer bio below -->
<h1>Your Name Here</h1>
<p>Write a short sentence about why you are learning to code.</p>

<!-- Add a <ul> with at least 2 <li> items -->
`,
      solutionCode: `<h1>Maya Patel</h1>
<p>I am a beginner coder excited to build modern web apps from zero.</p>
<ul>
  <li>Learn HTML & CSS</li>
  <li>Build a portfolio site</li>
  <li>Explore Python automation</li>
</ul>`,
      checks: [
        { type: 'code-regex', pattern: '<h1[^>]*>[^<]+</h1>', label: 'Contains an <h1> main heading with text' },
        { type: 'code-regex', pattern: '<p[^>]*>[^<]+</p>', label: 'Contains a <p> paragraph with text' },
        { type: 'code-regex', pattern: '<ul[^>]*>[\\s\\S]*<li[^>]*>[\\s\\S]*<li[^>]*>[\\s\\S]*</ul>', label: 'Contains a <ul> list with at least 2 <li> items' },
      ],
    },
    {
      id: 'html-4',
      type: 'lesson',
      title: 'Semantic Tags & Forms',
      duration: '8 min',
      summary: 'Use meaningful section tags and gather user input with forms.',
      sections: [
        {
          heading: 'Why Semantic HTML Matters',
          paragraphs: [
            'Instead of wrapping everything in generic <div> tags, semantic elements describe what each part of your page actually means. Screen readers, search engines, and teammates all love clean semantic code.',
          ],
          bullets: [
            '<header> holds your page title or navigation bar.',
            '<main> wraps the primary content of the page.',
            '<section> groups related content together.',
            '<footer> sits at the bottom with notes or contact links.',
          ],
        },
        {
          heading: 'Creating a Simple Form',
          codeTitle: 'contact-form.html',
          code: `<form>
  <label for="name">Your Name</label>
  <input id="name" type="text" placeholder="Enter name" />
  <button type="submit">Say Hello</button>
</form>`,
          tip: 'Matching the label "for" attribute to the input "id" makes forms much easier to click and use.',
        },
      ],
      starterCode: `<header>
  <h1>CodeNest Newsletter</h1>
</header>
<main>
  <section>
    <p>Get one beginner coding tip each week.</p>
    <form>
      <label for="email">Email:</label><br />
      <input id="email" type="email" placeholder="you@example.com" />
      <button type="submit">Join Free</button>
    </form>
  </section>
</main>
<footer>
  <p><small>Built with semantic HTML5</small></p>
</footer>`,
    },
    {
      id: 'html-5',
      type: 'quiz',
      title: 'HTML Fundamentals Quiz',
      duration: '5 min',
      summary: 'Test what you learned about tags, attributes, lists, and semantic structure.',
      questions: [
        {
          question: 'Which HTML tag creates the largest, most important heading?',
          options: ['<heading>', '<h1>', '<h6>', '<title>'],
          answerIndex: 1,
          explanation: '<h1> is the top-level heading tag; <h6> is the smallest heading.',
        },
        {
          question: 'Which element creates a numbered (ordered) list?',
          options: ['<ul>', '<ol>', '<li>', '<dl>'],
          answerIndex: 1,
          explanation: '<ol> stands for Ordered List and numbers each <li> item automatically.',
        },
        {
          question: 'Which attribute sets the destination URL on an <a> link?',
          options: ['src', 'link', 'href', 'url'],
          answerIndex: 2,
          explanation: 'href (Hypertext Reference) specifies the destination address of a link.',
        },
        {
          question: 'Why are semantic tags like <header> and <main> recommended?',
          options: [
            'They automatically add purple colors',
            'They describe page meaning for accessibility and readability',
            'They make HTML run like JavaScript',
            'They are required for browsers to display text',
          ],
          answerIndex: 1,
          explanation: 'Semantic elements help screen readers, search engines, and developers understand the structure of a page.',
        },
      ],
    },
    {
      id: 'html-6',
      type: 'project',
      title: 'Mini Project: Study Hub Page',
      duration: '12 min',
      summary: 'Build a complete single-page HTML Study Hub using semantic tags, a list, a link, and a goal form.',
      task: 'Create a mini Study Hub webpage with a header, a list of topics you want to learn, a helpful link, and a quick goal input form.',
      requirements: [
        'Use <header> and <main> semantic tags',
        'Include an <h1> title for your Study Hub',
        'Add a list (<ul> or <ol>) of study topics',
        'Include a <form> with an <input> and <button>',
      ],
      hint: 'Combine what you learned in Lessons 2 and 4 — start from the starter template and add your own topics and form fields!',
      starterCode: `<header>
  <h1>My Personal Study Hub</h1>
  <p>Tracking my journey from zero to confident coder.</p>
</header>

<main>
  <section>
    <h2>Topics on My Radar</h2>
    <ul>
      <li>HTML5 Semantic Pages</li>
      <li>CSS Flexbox & Grid</li>
      <li>JavaScript Logic</li>
    </ul>
  </section>

  <section>
    <h2>Add a New Goal</h2>
    <!-- Add a <form> with an <input> and a <button> below -->
  </section>
</main>

<footer>
  <p><a href="https://developer.mozilla.org" target="_blank">MDN Reference</a></p>
</footer>`,
      solutionCode: `<header>
  <h1>My Personal Study Hub</h1>
  <p>Tracking my journey from zero to confident coder.</p>
</header>

<main>
  <section>
    <h2>Topics on My Radar</h2>
    <ul>
      <li>HTML5 Semantic Pages</li>
      <li>CSS Flexbox & Grid</li>
      <li>JavaScript Logic</li>
    </ul>
  </section>

  <section>
    <h2>Add a New Goal</h2>
    <form>
      <label for="goal">Weekly Goal:</label>
      <input id="goal" type="text" placeholder="Finish CSS course" />
      <button type="submit">Save Goal</button>
    </form>
  </section>
</main>

<footer>
  <p><a href="https://developer.mozilla.org" target="_blank">MDN Reference</a></p>
</footer>`,
      checks: [
        { type: 'code-includes', value: '<header', label: 'Uses semantic <header> tag' },
        { type: 'code-includes', value: '<main', label: 'Uses semantic <main> tag' },
        { type: 'code-regex', pattern: '<h1[^>]*>[^<]+</h1>', label: 'Includes an <h1> heading' },
        { type: 'code-regex', pattern: '<(ul|ol)[^>]*>[\\s\\S]*<li', label: 'Includes a list of study topics' },
        { type: 'code-regex', pattern: '<form[\\s\\S]*<input[\\s\\S]*<button', label: 'Includes a <form> with <input> and <button>' },
      ],
    },
  ],
};
