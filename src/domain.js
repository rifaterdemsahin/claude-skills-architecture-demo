import { formatTokens } from './utils.js';

export class ConfigInstruction {
  constructor({ id, category, content, lines, isUniversal, triggerKeywords }) {
    this.id = id;
    this.category = category;
    this.content = content;
    this.lines = lines;
    this.isUniversal = isUniversal;
    this.triggerKeywords = triggerKeywords || [];
    this.tokens = Math.max(20, Math.round(this.lines * 13 + this.content.split(/\s+/).length * 2));
  }
}

export class Task {
  constructor({ id, type, description, keywords, expectedTokens }) {
    this.id = id;
    this.type = type;
    this.description = description;
    this.keywords = keywords;
    this.expectedTokens = expectedTokens || Math.round(description.split(/\s+/).length * 1.3);
  }
}

export class WorkloadMetrics {
  constructor() {
    this.tasksProcessed = 0;
    this.totalTokensLoaded = 0;
    this.totalTokensWasted = 0;
    this.latencyMs = 0;
    this.coordinatorInterventions = 0;
    this.errorsRecovered = 0;
    this.errorsEscalated = 0;
  }

  aggregate() {
    return {
      tasksProcessed: this.tasksProcessed,
      totalTokensLoaded: this.totalTokensLoaded,
      totalTokensWasted: this.totalTokensWasted,
      averageTokenWastePercent: this.tasksProcessed > 0
        ? (this.totalTokensWasted / this.totalTokensLoaded) * 100
        : 0,
      latencyMs: this.latencyMs,
      coordinatorInterventions: this.coordinatorInterventions,
      errorsRecovered: this.errorsRecovered,
      errorsEscalated: this.errorsEscalated,
      efficiencyScore: this.tasksProcessed > 0
        ? Math.round((1 - this.totalTokensWasted / Math.max(1, this.totalTokensLoaded)) * 100)
        : 0
    };
  }
}

export function createTestWorkload() {
  return [
    new Task({ id: 'T1', type: 'code', description: 'Write a React component with TypeScript', keywords: ['code', 'react', 'typescript'], expectedTokens: 80 }),
    new Task({ id: 'T2', type: 'code', description: 'Refactor the authentication middleware', keywords: ['code', 'auth', 'middleware'], expectedTokens: 95 }),
    new Task({ id: 'T3', type: 'code', description: 'Add unit tests for the API gateway', keywords: ['code', 'test', 'api'], expectedTokens: 110 }),
    new Task({ id: 'T4', type: 'code', description: 'Fix CSS layout bug in dashboard', keywords: ['code', 'css', 'fix'], expectedTokens: 60 }),
    new Task({ id: 'T5', type: 'code', description: 'Optimize database query in user service', keywords: ['code', 'database', 'optimize'], expectedTokens: 130 }),
    new Task({ id: 'T6', type: 'review', description: 'Review PR #342 for security vulnerabilities', keywords: ['review', 'pr', 'security'], expectedTokens: 200 }),
    new Task({ id: 'T7', type: 'deploy', description: 'Deploy v2.4.1 to production environment', keywords: ['deploy', 'production', 'release'], expectedTokens: 180 }),
    new Task({ id: 'T8', type: 'migrate', description: 'Run database migration for user schema v3', keywords: ['migrate', 'database', 'schema'], expectedTokens: 220 }),
    new Task({ id: 'T9', type: 'code', description: 'Implement caching layer for product API', keywords: ['code', 'cache', 'api'], expectedTokens: 100 }),
    new Task({ id: 'T10', type: 'code', description: 'Update error handling in payment service', keywords: ['code', 'error', 'payment'], expectedTokens: 90 })
  ];
}

export function createNaiveConfig() {
  return [
    new ConfigInstruction({ id: 'C1', category: 'formatting', content: 'Use 2-space indentation, single quotes, trailing commas, 100 char line limit', lines: 3, isUniversal: true }),
    new ConfigInstruction({ id: 'C2', category: 'naming', content: 'camelCase for variables/functions, PascalCase for classes/components, UPPER_SNAKE for constants', lines: 3, isUniversal: true }),
    new ConfigInstruction({ id: 'C3', category: 'typescript', content: 'Strict mode enabled, no implicit any, explicit return types on public methods', lines: 4, isUniversal: true }),
    new ConfigInstruction({ id: 'C4', category: 'testing', content: 'Jest with @testing-library/react. Coverage >= 80%. Mock external services. Test error states.', lines: 8, isUniversal: true }),
    new ConfigInstruction({ id: 'C5', category: 'pr_review', content: 'PR checklist: no secrets, no console.log, lint passes, coverage maintained, CHANGELOG updated, breaking changes documented', lines: 12, isUniversal: false, triggerKeywords: ['review', 'pr'] }),
    new ConfigInstruction({ id: 'C6', category: 'deploy', content: 'Release process: bump version, update changelog, tag commit, run CI, deploy to staging, smoke test, deploy to prod, monitor for 10min', lines: 15, isUniversal: false, triggerKeywords: ['deploy', 'release'] }),
    new ConfigInstruction({ id: 'C7', category: 'migration', content: 'DB migration: backup first, run DOWN script, validate rollback, run UP script, verify data integrity, update ORM models, commit migration files', lines: 14, isUniversal: false, triggerKeywords: ['migrate', 'database'] }),
    new ConfigInstruction({ id: 'C8', category: 'git', content: 'Commit style: conventional commits. Branch naming: type/description. Squash before merge.', lines: 6, isUniversal: true }),
    new ConfigInstruction({ id: 'C9', category: 'docs', content: 'JSDoc for public APIs. README for each package. ADRs for architecture decisions.', lines: 5, isUniversal: true }),
    new ConfigInstruction({ id: 'C10', category: 'security', content: 'No secrets in code. Use env vars. Validate all inputs. Sanitize outputs. Rate limit endpoints.', lines: 7, isUniversal: true }),
    new ConfigInstruction({ id: 'C11', category: 'accessibility', content: 'WCAG 2.1 AA compliance. Semantic HTML. Keyboard navigation. aria attributes. Color contrast.', lines: 6, isUniversal: true }),
    new ConfigInstruction({ id: 'C12', category: 'performance', content: 'Lazy load routes. Optimize images. Code split bundles. Virtualize long lists. Debounce search.', lines: 7, isUniversal: true }),
    new ConfigInstruction({ id: 'C13', category: 'logging', content: 'Structured logging with correlation IDs. Log levels: debug/info/warn/error. No PII in logs.', lines: 5, isUniversal: true }),
    new ConfigInstruction({ id: 'C14', category: 'error_handling', content: 'Global error boundaries. Graceful degradation. User-friendly error messages. Retry with exponential backoff.', lines: 6, isUniversal: true }),
    new ConfigInstruction({ id: 'C15', category: 'pr_review', content: 'Security review: check for SQL injection, XSS, CSRF, auth bypass, insecure deserialization', lines: 8, isUniversal: false, triggerKeywords: ['review', 'security'] }),
    new ConfigInstruction({ id: 'C16', category: 'deploy', content: 'Rollback procedure: git revert, deploy previous tag, restore database backup, notify team', lines: 8, isUniversal: false, triggerKeywords: ['deploy', 'rollback'] }),
    new ConfigInstruction({ id: 'C17', category: 'migration', content: 'Zero-downtime migration patterns: expand-migrate-contract, feature flags, dual-writes', lines: 6, isUniversal: false, triggerKeywords: ['migrate', 'zero-downtime'] }),
    new ConfigInstruction({ id: 'C18', category: 'code_review', content: 'Code review guidelines: readability, test coverage, error handling, performance impact, security implications', lines: 7, isUniversal: true }),
    new ConfigInstruction({ id: 'C19', category: 'api_design', content: 'RESTful conventions. Versioned endpoints. Consistent error responses. Pagination. Rate limiting headers.', lines: 6, isUniversal: true }),
    new ConfigInstruction({ id: 'C20', category: 'dependencies', content: 'Pin major versions. Dependabot enabled. Weekly audit. No deprecated packages. License compliance.', lines: 6, isUniversal: true }),
  ];
}

export function createResilientUniversalConfig() {
  return [
    new ConfigInstruction({ id: 'U1', category: 'formatting', content: 'Use 2-space indentation, single quotes, trailing commas, 100 char line limit', lines: 3, isUniversal: true }),
    new ConfigInstruction({ id: 'U2', category: 'naming', content: 'camelCase for variables/functions, PascalCase for classes/components, UPPER_SNAKE for constants', lines: 3, isUniversal: true }),
    new ConfigInstruction({ id: 'U3', category: 'typescript', content: 'Strict mode enabled, no implicit any, explicit return types on public methods', lines: 4, isUniversal: true }),
    new ConfigInstruction({ id: 'U4', category: 'testing', content: 'Jest with @testing-library/react. Coverage >= 80%. Mock external services. Test error states.', lines: 8, isUniversal: true }),
    new ConfigInstruction({ id: 'U5', category: 'git', content: 'Commit style: conventional commits. Branch naming: type/description. Squash before merge.', lines: 6, isUniversal: true }),
    new ConfigInstruction({ id: 'U6', category: 'docs', content: 'JSDoc for public APIs. README for each package. ADRs for architecture decisions.', lines: 5, isUniversal: true }),
    new ConfigInstruction({ id: 'U7', category: 'security', content: 'No secrets in code. Use env vars. Validate all inputs. Sanitize outputs. Rate limit endpoints.', lines: 7, isUniversal: true }),
    new ConfigInstruction({ id: 'U8', category: 'accessibility', content: 'WCAG 2.1 AA compliance. Semantic HTML. Keyboard navigation. aria attributes. Color contrast.', lines: 6, isUniversal: true }),
    new ConfigInstruction({ id: 'U9', category: 'performance', content: 'Lazy load routes. Optimize images. Code split bundles. Virtualize long lists. Debounce search.', lines: 7, isUniversal: true }),
    new ConfigInstruction({ id: 'U10', category: 'logging', content: 'Structured logging with correlation IDs. Log levels: debug/info/warn/error. No PII in logs.', lines: 5, isUniversal: true }),
    new ConfigInstruction({ id: 'U11', category: 'error_handling', content: 'Global error boundaries. Graceful degradation. User-friendly error messages. Retry with exponential backoff.', lines: 6, isUniversal: true }),
    new ConfigInstruction({ id: 'U12', category: 'code_review', content: 'Code review guidelines: readability, test coverage, error handling, performance impact, security implications', lines: 7, isUniversal: true }),
    new ConfigInstruction({ id: 'U13', category: 'api_design', content: 'RESTful conventions. Versioned endpoints. Consistent error responses. Pagination. Rate limiting headers.', lines: 6, isUniversal: true }),
    new ConfigInstruction({ id: 'U14', category: 'dependencies', content: 'Pin major versions. Dependabot enabled. Weekly audit. No deprecated packages. License compliance.', lines: 6, isUniversal: true }),
  ];
}

export const SKILL_DEFINITIONS = {
  review: {
    triggerKeywords: ['review', 'pr'],
    instructions: [
      'PR checklist: no secrets, no console.log, lint passes, coverage maintained, CHANGELOG updated, breaking changes documented',
      'Security review: check for SQL injection, XSS, CSRF, auth bypass, insecure deserialization'
    ],
    lines: 20,
    tokens: 200
  },
  deploy: {
    triggerKeywords: ['deploy', 'release'],
    instructions: [
      'Release process: bump version, update changelog, tag commit, run CI, deploy to staging, smoke test, deploy to prod, monitor for 10min',
      'Rollback procedure: git revert, deploy previous tag, restore database backup, notify team'
    ],
    lines: 23,
    tokens: 230
  },
  migrate: {
    triggerKeywords: ['migrate', 'database'],
    instructions: [
      'DB migration: backup first, run DOWN script, validate rollback, run UP script, verify data integrity, update ORM models, commit migration files',
      'Zero-downtime migration patterns: expand-migrate-contract, feature flags, dual-writes'
    ],
    lines: 20,
    tokens: 200
  }
};

