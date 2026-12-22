import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Play, ArrowUpRight } from 'lucide-react';

const SNIPPETS = [
  {
    id: 'python',
    filename: 'hello.py',
    dotColor: '#3b82f6',
    output: 'Welcome to CodeNest, Maya! Ready to build.',
    link: '/learn/python/py-1',
    lines: [
      <>
        <span className="tok-cm"># Your very first Python program</span>
      </>,
      <>
        name = <span className="tok-str">"Maya"</span>
      </>,
      <>
        goal = <span className="tok-str">"build real projects"</span>
      </>,
      <></>,
      <>
        <span className="tok-kw">def</span> <span className="tok-fn">welcome</span>(student):
      </>,
      <>
        {'    '}
        <span className="tok-fn">print</span>(<span className="tok-str">f"Welcome to CodeNest, </span>
        <span className="tok-op">{'{student}'}</span>
        <span className="tok-str">!"</span>)
      </>,
      <></>,
      <>
        <span className="tok-fn">welcome</span>(name)
      </>,
      <>
        <span className="tok-fn">print</span>(<span className="tok-str">"Ready to build."</span>)
      </>,
    ],
  },
  {
    id: 'html',
    filename: 'index.html',
    dotColor: '#f97316',
    output: 'Rendered live: Heading + button card in browser',
    link: '/learn/html/html-1',
    lines: [
      <>
        <span className="tok-cm">&lt;!-- Clean, readable webpage structure --&gt;</span>
      </>,
      <>
        <span className="tok-tag">&lt;section</span> <span className="tok-attr">class</span>=<span className="tok-str">"card"</span>
        <span className="tok-tag">&gt;</span>
      </>,
      <>
        {'  '}
        <span className="tok-tag">&lt;h1&gt;</span>Learn Coding From Zero.<span className="tok-tag">&lt;/h1&gt;</span>
      </>,
      <>
        {'  '}
        <span className="tok-tag">&lt;p&gt;</span>One clear lesson at a time.<span className="tok-tag">&lt;/p&gt;</span>
      </>,
      <>
        {'  '}
        <span className="tok-tag">&lt;button&gt;</span>Start Learning<span className="tok-tag">&lt;/button&gt;</span>
      </>,
      <>
        <span className="tok-tag">&lt;/section&gt;</span>
      </>,
      <></>,
      <>
        <span className="tok-cm">&lt;!-- Zero setup required! --&gt;</span>
      </>,
    ],
  },
  {
    id: 'javascript',
    filename: 'app.js',
    dotColor: '#facc15',
    output: 'Streak unlocked: 5 days • +250 XP',
    link: '/learn/javascript/js-1',
    lines: [
      <>
        <span className="tok-kw">const</span> lessonsDone = <span className="tok-num">5</span>;
      </>,
      <>
        <span className="tok-kw">const</span> xpPerLesson = <span className="tok-num">50</span>;
      </>,
      <></>,
      <>
        <span className="tok-kw">function</span> <span className="tok-fn">calcXP</span>(count) {'{'}
      </>,
      <>
        {'  '}
        <span className="tok-kw">return</span> count <span className="tok-op">*</span> xpPerLesson;
      </>,
      <>{'}'}</>,
      <></>,
      <>
        <span className="tok-fn">console.log</span>(<span className="tok-str">`Streak unlocked: </span>
        <span className="tok-op">${'{lessonsDone}'}</span>
        <span className="tok-str"> days`</span>);
      </>,
      <>
        <span className="tok-fn">console.log</span>(<span className="tok-str">`+</span>
        <span className="tok-op">${'{calcXP(lessonsDone)}'}</span>
        <span className="tok-str"> XP`</span>);
      </>,
    ],
  },
  {
    id: 'css',
    filename: 'styles.css',
    dotColor: '#38bdf8',
    output: 'Applied dark navy gradient card with smooth hover',
    link: '/learn/css/css-1',
    lines: [
      <>
        <span className="tok-fn">.card</span> {'{'}
      </>,
      <>
        {'  '}
        <span className="tok-attr">background</span>: <span className="tok-str">#0f172a</span>;
      </>,
      <>
        {'  '}
        <span className="tok-attr">border</span>: <span className="tok-num">1px</span> solid <span className="tok-str">#8b5cf6</span>;
      </>,
      <>
        {'  '}
        <span className="tok-attr">border-radius</span>: <span className="tok-num">16px</span>;
      </>,
      <>
        {'  '}
        <span className="tok-attr">padding</span>: <span className="tok-num">24px</span>;
      </>,
      <>{'}'}</>,
      <></>,
      <>
        <span className="tok-fn">.card:hover</span> {'{'}
      </>,
      <>
        {'  '}
        <span className="tok-attr">transform</span>: <span className="tok-kw">translateY</span>(<span className="tok-num">-4px</span>);
      </>,
      <>{'}'}</>,
    ],
  },
];

export default function HeroCodePreview() {
  const [activeId, setActiveId] = useState('python');
  const active = SNIPPETS.find((s) => s.id === activeId) || SNIPPETS[0];

  return (
    <div className="editor-preview animate-fade-up delay-2" aria-label="Interactive code editor preview">
      <div className="editor-chrome">
        <div className="window-dots" aria-hidden="true">
          <span className="window-dot red" />
          <span className="window-dot yellow" />
          <span className="window-dot green" />
        </div>
        <div className="editor-tabs" role="tablist">
          {SNIPPETS.map((snippet) => (
            <button
              key={snippet.id}
              type="button"
              role="tab"
              aria-selected={snippet.id === activeId}
              className={`editor-tab ${snippet.id === activeId ? 'active' : ''}`}
              onClick={() => setActiveId(snippet.id)}
            >
              <span className="editor-tab-dot" style={{ background: snippet.dotColor }} />
              {snippet.filename}
            </button>
          ))}
        </div>
      </div>

      <div className="editor-body" key={active.id}>
        {active.lines.map((line, i) => (
          <div className="code-line" key={i}>
            <span className="code-ln">{i + 1}</span>
            <span>
              {line}
              {i === active.lines.length - 1 && <span className="editor-cursor" aria-hidden="true" />}
            </span>
          </div>
        ))}
      </div>

      <div className="editor-output-bar">
        <div className="editor-output-text">
          <span className="editor-output-label">
            <Play size={10} style={{ display: 'inline', marginRight: 3, verticalAlign: '-1px' }} />
            Output
          </span>
          <span>{active.output}</span>
        </div>
        <Link to={active.link} className="btn btn-ghost btn-sm" style={{ color: '#a78bfa' }}>
          Try live <ArrowUpRight size={14} />
        </Link>
      </div>
    </div>
  );
}
