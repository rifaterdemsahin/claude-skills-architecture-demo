import { createNaiveConfig } from './domain.js';
import { TokenCounter, LatencySimulator } from './infrastructure.js';

export class NaiveSubagent {
  constructor() {
    this.name = 'NaiveMonolithicAgent';
    this.config = createNaiveConfig();
    this.tokenCounter = new TokenCounter();
    this.latency = new LatencySimulator(15);
    this.interventions = 0;
  }

  isRelevant(instruction, task) {
    if (instruction.isUniversal) return true;
    return instruction.triggerKeywords.some(kw => task.keywords.includes(kw));
  }

  async process(task) {
    const allInstructions = this.config;

    let loaded = 0;
    let wasted = 0;
    for (const inst of allInstructions) {
      const tokens = inst.tokens;
      loaded += tokens;
      if (!this.isRelevant(inst, task)) {
        wasted += tokens;
      }
    }
    this.tokenCounter.totalLoaded += loaded;
    this.tokenCounter.totalWasted += wasted;
    if (!this.tokenCounter.byTaskType[task.type]) {
      this.tokenCounter.byTaskType[task.type] = { loaded: 0, wasted: 0 };
    }
    this.tokenCounter.byTaskType[task.type].loaded += loaded;
    this.tokenCounter.byTaskType[task.type].wasted += wasted;

    await this.latency.simulate(loaded * 0.5);

    const irrelevantInstructions = allInstructions.filter(
      inst => !this.isRelevant(inst, task)
    );

    if (irrelevantInstructions.length > 0 && Math.random() < 0.3) {
      this.interventions++;
      const leaked = irrelevantInstructions[0];
      return {
        status: 'intervention_required',
        taskId: task.id,
        description: task.description,
        tokensLoaded: loaded,
        tokensWasted: wasted,
        wastePercent: ((wasted / loaded) * 100).toFixed(1),
        warning: `⚠️  Coordinator intervention: "${leaked.category}" instructions (${leaked.tokens} tokens) loaded unnecessarily. Token context contaminated.`,
        details: `Naive agent loaded ALL ${allInstructions.length} instructions (${loaded} tokens) for a "${task.type}" task. Only ${loaded - wasted} tokens were relevant.`
      };
    }

    return {
      status: 'completed',
      taskId: task.id,
      description: task.description,
      tokensLoaded: loaded,
      tokensWasted: wasted,
      wastePercent: ((wasted / loaded) * 100).toFixed(1)
    };
  }

  getMetrics() {
    return {
      name: this.name,
      totalTokensLoaded: this.tokenCounter.totalLoaded,
      totalTokensWasted: this.tokenCounter.totalWasted,
      wastePercent: this.tokenCounter.totalLoaded > 0
        ? (this.tokenCounter.totalWasted / this.tokenCounter.totalLoaded) * 100
        : 0,
      coordinatorInterventions: this.interventions,
      byTaskType: this.tokenCounter.byTaskType
    };
  }
}
