export class TokenBudgetExceeded extends Error {
  constructor(message, { budget, consumed }) {
    super(message);
    this.name = 'TokenBudgetExceeded';
    this.recoverable = true;
    this.budget = budget;
    this.consumed = consumed;
  }
}

export class ContextOverflow extends Error {
  constructor(message, { maxTokens, loadedTokens }) {
    super(message);
    this.name = 'ContextOverflow';
    this.recoverable = true;
    this.maxTokens = maxTokens;
    this.loadedTokens = loadedTokens;
  }
}

export class IrrelevantInstructionLoaded extends Error {
  constructor(message, { instructionId, taskType }) {
    super(message);
    this.name = 'IrrelevantInstructionLoaded';
    this.recoverable = false;
    this.instructionId = instructionId;
    this.taskType = taskType;
  }
}

export class LatencySimulator {
  constructor(baseMs = 10) {
    this.baseMs = baseMs;
  }

  async simulate(delayMs) {
    const ms = delayMs || this.baseMs + Math.random() * 20;
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}

export class TokenCounter {
  constructor() {
    this.totalLoaded = 0;
    this.totalWasted = 0;
    this.byTaskType = {};
  }

  load(instructions, task, isRelevant) {
    let loaded = 0;
    let wasted = 0;
    for (const inst of instructions) {
      const tokens = inst.tokens;
      loaded += tokens;
      if (!isRelevant(inst, task)) {
        wasted += tokens;
      }
    }
    this.totalLoaded += loaded;
    this.totalWasted += wasted;
    if (!this.byTaskType[task.type]) {
      this.byTaskType[task.type] = { loaded: 0, wasted: 0 };
    }
    this.byTaskType[task.type].loaded += loaded;
    this.byTaskType[task.type].wasted += wasted;
    return { loaded, wasted };
  }

  snapshot() {
    return {
      totalLoaded: this.totalLoaded,
      totalWasted: this.totalWasted,
      wastePercent: this.totalLoaded > 0 ? (this.totalWasted / this.totalLoaded) * 100 : 0,
      byTaskType: this.byTaskType
    };
  }

  reset() {
    this.totalLoaded = 0;
    this.totalWasted = 0;
    this.byTaskType = {};
  }
}
