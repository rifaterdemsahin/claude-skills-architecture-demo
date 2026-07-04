export const WALKTHROUGH_STEPS = [
  {
    step: 0,
    title: '📋 The Problem: CLAUDE.md Overload',
    selector: '.step-card-0',
    text: 'Your CLAUDE.md has grown to over 400 lines. It contains everything from coding standards and testing conventions to PR review checklists, deployment workflows, and database migration procedures. The problem is that Claude must load ALL of this context for every single request, even when you are just asking for a simple code refactor. This wastes tokens, slows down responses, and increases costs.',
    duration: 25
  },
  {
    step: 1,
    title: '❌ The Naive Approach: Everything in One File',
    selector: '.step-card-1',
    text: 'The naive approach keeps all instructions in a single monolithic CLAUDE.md file. When Claude starts a new task, it loads all 400 plus lines regardless of relevance. A simple "fix this CSS bug" request also loads PR review procedures, deployment runbooks, and database migration scripts. This causes context window pressure, token waste of up to 80 percent, and frequent coordinator interventions when irrelevant instructions leak into the context.',
    duration: 30
  },
  {
    step: 2,
    title: '🚀 The Solution: Universal Rules + On-Demand Skills',
    selector: '.step-card-2',
    text: 'The resilient architecture separates concerns into two layers. Universal rules like formatting, naming conventions, and TypeScript configuration stay in CLAUDE.md because they apply to every coding task. Task-specific workflows for PR reviews, deployments, and migrations are extracted into Skills with trigger keywords. Skills only load into context when the user explicitly mentions relevant keywords like review, deploy, or migrate.',
    duration: 30
  },
  {
    step: 3,
    title: '🛡️ How Skills Work: Context Isolation',
    selector: '.step-card-3',
    text: 'Skills provide context isolation. Each skill has trigger keywords that activate it only when needed. The PR review skill triggers on mention of review or PR. The deployment skill triggers on deploy or release. The migration skill triggers on migrate or database. This means Claude only loads the instructions relevant to the current task, saving 40 to 60 percent of token budget and completely eliminating coordinator interventions.',
    duration: 30
  },
  {
    step: 4,
    title: '📊 The Results: Measurable Improvement',
    selector: '.step-card-4',
    text: 'The quantitative results speak for themselves. Token consumption drops by over 40 percent per request. Coordinator interventions are eliminated entirely. Response latency decreases significantly because less context needs to be processed. The efficiency score improves dramatically. The resilient approach is clearly superior for any team with diverse task types.',
    duration: 25
  }
];
