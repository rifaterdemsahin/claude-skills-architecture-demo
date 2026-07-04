import { createResilientUniversalConfig, SKILL_DEFINITIONS } from './domain.js';
import { LatencySimulator } from './infrastructure.js';

export class ResilientSubagent {
  constructor() {
    this.name = 'ResilientSkillBasedAgent';
    this.universalConfig = createResilientUniversalConfig();
    this.latency = new LatencySimulator(8);
    this.skillsLoaded = 0;
    this.totalTokensLoaded = 0;
    this.totalTokensWasted = 0;
    this.byTaskType = {};
  }

  async process(task) {
    const universalTokens = this.universalConfig.reduce((sum, inst) => sum + inst.tokens, 0);
    let loaded = universalTokens;
    let wasted = 0;

    let skillInstructions = [];
    for (const [skillName, skillDef] of Object.entries(SKILL_DEFINITIONS)) {
      const triggered = task.keywords.some(kw => skillDef.triggerKeywords.includes(kw));
      if (triggered) {
        skillInstructions.push({ name: skillName, tokens: skillDef.tokens });
        loaded += skillDef.tokens;
      }
    }

    this.totalTokensLoaded += loaded;
    this.totalTokensWasted += wasted;
    if (!this.byTaskType[task.type]) {
      this.byTaskType[task.type] = { loaded: 0, wasted: 0 };
    }
    this.byTaskType[task.type].loaded += loaded;
    this.byTaskType[task.type].wasted += wasted;

    await this.latency.simulate(loaded * 0.3);

    if (skillInstructions.length > 0) {
      this.skillsLoaded++;
    }

    return {
      status: 'completed',
      taskId: task.id,
      description: task.description,
      tokensLoaded: loaded,
      tokensWasted: wasted,
      wastePercent: ((wasted / loaded) * 100).toFixed(1),
      universalTokens: universalTokens,
      skillTokens: skillInstructions.reduce((sum, s) => sum + s.tokens, 0),
      skillsActivated: skillInstructions.map(s => s.name),
      details: `Resilient agent loaded ${this.universalConfig.length} universal instructions (${universalTokens} tokens)${skillInstructions.length > 0 ? ` + ${skillInstructions.length} skill(s) (${skillInstructions.reduce((sum, s) => sum + s.tokens, 0)} tokens)` : ''}.`
    };
  }

  getMetrics() {
    return {
      name: this.name,
      totalTokensLoaded: this.totalTokensLoaded,
      totalTokensWasted: this.totalTokensWasted,
      wastePercent: this.totalTokensLoaded > 0
        ? (this.totalTokensWasted / this.totalTokensLoaded) * 100
        : 0,
      coordinatorInterventions: 0,
      skillsLoaded: this.skillsLoaded,
      byTaskType: this.byTaskType
    };
  }
}
