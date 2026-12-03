export const fieldLimits = {idea: 3000, audience: 300, outcome: 500};

export function createBrief(input) {
  if (!input || typeof input !== "object" || Array.isArray(input)
      || Object.keys(input).length !== Object.keys(fieldLimits).length) {
    throw new TypeError("Supply an idea, audience and prototype outcome.");
  }
  const fields = {};
  for (const [name, max] of Object.entries(fieldLimits)) {
    const value = input[name];
    if (!Object.hasOwn(input, name) || typeof value !== "string" || !value.trim() || value.length > max) {
      throw new TypeError("Invalid brief field: " + name);
    }
    fields[name] = value.trim();
  }
  return [
    "Proposed builder brief",
    "",
    "Idea: " + fields.idea,
    "Audience: " + fields.audience,
    "Prototype outcome: " + fields.outcome,
    "",
    "1. Locate official sources and record the date you checked each one.",
    "2. Verify network access, dependencies and technical constraints.",
    "3. Define acceptance criteria for the proposed outcome and record the approved data scope.",
    "4. Name a contributor and an independent reviewer.",
    "5. Ask the owner to review the version before starting implementation.",
  ].join("\n");
}
