/* Pages with their own written content. A service or category that is not
   listed keeps its short standard page and stays out of search results.
   To bring one back: write its content, add it here, and rebuild. */
import * as core from "./core";
import * as supporting from "./supporting";
export { categoryGuides } from "./categories";

export const serviceGuides = {
  "generative-ai-development": core.generativeAi,
  "workflow-automation": core.workflowAutomation,
  "custom-software-development": core.customSoftware,
  "data-engineering": core.dataEngineering,
  "digital-transformation": core.digitalTransformation,
  "ai-strategy-consulting": supporting.aiStrategy,
  "rag-solutions": supporting.rag,
  "ai-agents": supporting.aiAgents,
  "intelligent-document-processing": supporting.documentProcessing,
  "api-integration": supporting.apiIntegration,
  "responsible-ai-governance": supporting.responsibleAi,
};

export const categoryLeadGuides = {
  "artificial-intelligence": core.artificialIntelligence,
  "cloud-technology": core.cloud,
};
