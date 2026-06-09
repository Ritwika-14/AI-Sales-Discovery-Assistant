const industries =
require("../data/industries.json");

const buildSalesPrompt = (
 company,
 industry,
 challenge,
 industryContext
)=>{

return `

You are a Senior Solutions Engineer.

Company:
${company}

Industry:
${industry}

Challenge:
${challenge}

Industry Considerations:
${industryContext}

Generate:

# Discovery Questions

Generate 5 detailed discovery questions.

# Business Pain Points

Generate key pain points.

# Recommended Solution

Suggest an ideal SaaS solution.

# ROI Talking Points

Provide estimated business impact.

# Executive Summary

Professional summary.

`;

};

module.exports = buildSalesPrompt;