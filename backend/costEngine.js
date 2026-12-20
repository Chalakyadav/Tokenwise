const { modelPricing, modelTiers } = require("./pricing");

function calculateCost(workload, pricing) {
const inputCost =
(workload.requests * workload.inputTokens / 1000000) *
pricing.input;

const outputCost =
(workload.requests * workload.outputTokens / 1000000) *
pricing.output;

return inputCost + outputCost;
}

function analyzeWorkloads(workloads) {
if (!Array.isArray(workloads) || workloads.length === 0) {
throw new Error("At least one workload is required");
}

const results = workloads.map((workload) => {
const {
id,
model,
requests,
inputTokens,
outputTokens,
quality,
cacheshare = 0,
batchShare = 0
} = workload;

if (
  !model ||
  !modelPricing[model] ||
  !Number.isFinite(requests) ||
  !Number.isFinite(inputTokens) ||
  !Number.isFinite(outputTokens) ||
  !Number.isFinite(cacheshare) ||
  !Number.isFinite(batchShare) ||
  requests <= 0 ||
  inputTokens < 0 ||
  outputTokens < 0 ||
  cacheshare < 0 || cacheshare > 100 ||
  batchShare < 0 || batchShare > 100
) {
  throw new Error("Invalid workload details");
}

const pricing = modelPricing[model];

const currentCost = calculateCost(workload, pricing);



let allowedTiers;

if (quality === "Must stay frontier") {
  allowedTiers = ["frontier"];
} else if (quality === "Good enough") {
  allowedTiers = ["mid", "small"];
} else {
  allowedTiers = ["small"];
}

const alternatives = Object.entries(modelPricing)
  .filter(([modelName]) =>
    modelName !== model &&
    allowedTiers.includes(modelTiers[modelName])
  )
  .map(([modelName, alternativePricing]) => {
    const cost = calculateCost(workload, alternativePricing);

    return {
      model: modelName,
      cost,
      savings: currentCost - cost
    };
  })
  .filter((item) => item.savings > 0)
  .sort((a, b) => b.savings - a.savings)
  .slice(0, 3);

const bestAlternative = alternatives[0];

const optimizedBaseCost = bestAlternative
  ? bestAlternative.cost
  : currentCost;

const optimizedPricing = bestAlternative
  ? modelPricing[bestAlternative.model]
  : pricing;

const cachingSavings =
  (workload.requests * workload.inputTokens / 1000000) *
  optimizedPricing.input *
  (cacheshare / 100) *
  0.50;

const batchSavings =
  (optimizedBaseCost - cachingSavings) *
  (batchShare / 100) *
  0.20;

const optimizedCost = Math.max(
  0,
  optimizedBaseCost - cachingSavings - batchSavings
);
return {
  id,
  currentModel: model,
  currentCost,
  optimizedCost,
  savings: currentCost - optimizedCost,
  cachingSavings,
  batchSavings,
  alternatives
};

});

const currentMonthlyCost = results.reduce(
(total, item) => total + item.currentCost,
0
);

const optimizedMonthlyCost = results.reduce(
(total, item) => total + item.optimizedCost,
0
);

const cachingSavings = results.reduce(
(total, item) => total + item.cachingSavings,
0
);

const batchSavings = results.reduce(
(total, item) => total + item.batchSavings,
0
);

const monthlySavings =
currentMonthlyCost - optimizedMonthlyCost;

return {
results,
currentMonthlyCost,
optimizedMonthlyCost,
monthlySavings,
annualSavings: monthlySavings * 12,
cachingSavings,
batchSavings
};
}

module.exports = { analyzeWorkloads };