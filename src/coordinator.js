import { createTestWorkload, WorkloadMetrics } from './domain.js';

export class Coordinator {
  constructor(subagent) {
    this.subagent = subagent;
    this.metrics = new WorkloadMetrics();
    this.results = [];
  }

  async executeAll(tasks) {
    const startTime = Date.now();

    for (const task of tasks) {
      try {
        const result = await this.subagent.process(task);
        this.results.push(result);
        this.metrics.tasksProcessed++;
        this.metrics.totalTokensLoaded += result.tokensLoaded;
        this.metrics.totalTokensWasted += result.tokensWasted || 0;

        if (result.status === 'intervention_required') {
          this.metrics.coordinatorInterventions++;
        }
      } catch (err) {
        this.results.push({
          status: 'error',
          taskId: task.id,
          error: err.message
        });
        this.metrics.tasksProcessed++;
        this.metrics.errorsEscalated++;
      }
    }

    this.metrics.latencyMs = Date.now() - startTime;
    return this.metrics.aggregate();
  }

  static async runComparison() {
    const { NaiveSubagent } = await import('./subagent-naive.js');
    const { ResilientSubagent } = await import('./subagent-resilient.js');
    const tasks = createTestWorkload();

    const naiveAgent = new NaiveSubagent();
    const resilientAgent = new ResilientSubagent();

    const naiveCoord = new Coordinator(naiveAgent);
    const resilientCoord = new Coordinator(resilientAgent);

    const [naiveMetrics, resilientMetrics] = await Promise.all([
      naiveCoord.executeAll(tasks),
      resilientCoord.executeAll(tasks)
    ]);

    const naiveRaw = naiveAgent.getMetrics();
    const resilientRaw = resilientAgent.getMetrics();

    return {
      naive: {
        metrics: naiveMetrics,
        raw: naiveRaw,
        results: naiveCoord.results
      },
      resilient: {
        metrics: resilientMetrics,
        raw: resilientRaw,
        results: resilientCoord.results
      },
      tasks
    };
  }
}
