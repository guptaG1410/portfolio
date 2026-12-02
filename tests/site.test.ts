import assert from "node:assert/strict";
import { test } from "node:test";
import { aboutStats, achievements, experience, nav, projects, site } from "../lib/site";

test("project links use published repositories and no invented demos", () => {
  assert.deepEqual(
    projects.map((project) => [project.slug, project.liveUrl, project.repositoryUrl]),
    [
      ["geniai", null, "https://github.com/guptaG1410/GenAi-Insurance-Chatbot"],
      ["socioverse", "https://socioverse-m3br.onrender.com/", "https://github.com/guptaG1410/SocioVerse"],
    ],
  );
});

test("leetcode uses the published profile unless overridden", () => {
  const expected = process.env.NEXT_PUBLIC_LEETCODE_URL?.trim() || "https://leetcode.com/u/guptagovind1410/";
  assert.equal(site.leetcodeUrl, expected);
});

test("achievement figures keep their project context", () => {
  for (const metric of achievements) {
    assert.match(metric.context, /Charmai Technologies|Misemind Technologies/);
  }
});

test("project-specific about stats name the company", () => {
  const projectStats = aboutStats.filter((stat) => stat.label !== "Years of experience");
  for (const stat of projectStats) {
    assert.match(stat.context, /Charmai Technologies/);
  }
});

test("navigation targets are unique", () => {
  const ids = nav.map((item) => item.id);
  assert.equal(new Set(ids).size, ids.length);
});

test("public copy does not include setup notes", () => {
  const visible = [
    ...aboutStats.map((stat) => stat.context),
    ...achievements.map((metric) => metric.context),
    site.intro,
  ].join(" ");
  assert.doesNotMatch(visible, /career-wide|lib\/site|RESEND_|NEXT_PUBLIC|not added yet/i);
});

test("experience entries keep their companies and dates", () => {
  assert.deepEqual(
    experience.map((role) => role.company),
    ["Charmai Technologies Pvt. Ltd.", "Misemind Technologies Pvt. Ltd.", "TGH Tech"],
  );
  assert.equal(experience[0]?.dates, "March 2025 – Present");
  assert.equal(experience[2]?.location, "Kochi, Kerala · Remote");
});
