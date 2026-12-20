"use strict";

// Deterministic entry generator for:
// The Funniest One-Line Excuse for Forgetting a Birthday

function generateEntry() {
  const setup =
    "I joined a support group for people who forget birthdays, and I thought the first rule was that we all had to forget one.";
  const punchline = "Yours was my homework.";
  return `${setup} ${punchline}`;
}

module.exports = { generateEntry };
