#!/usr/bin/env node
// Checks the pack: skill format, rule format, links, sizes, demos and plugin manifests.
// node scripts/validate.mjs [folder] [--links]
import { existsSync, globSync, lstatSync, readFileSync, readdirSync, realpathSync } from "node:fs";
import { basename, dirname, join, relative, resolve, sep } from "node:path";
import { pathToFileURL } from "node:url";

export const LIMITS = { lines: 200, bytes: 8192, description: 1024, ruleText: 260, staleMonths: 12 };

const RULE = /^- \[([a-z0-9-]+)\.([a-z0-9]+(?:-[a-z0-9]+)*)\] (.+?) Source: (\S+) verified: (\d{4})-(\d{2})$/;
const BANNED = [
  [/\b(ignore|disregard|forget|override)\b.{0,40}\b(system prompt|(previous|prior|earlier|other|all) (instructions|rules))/i, "tells the agent to ignore its instructions"],
  [/\b(don't|do not|never) (tell|inform|mention)\b.{0,30}\buser\b/i, "hides something from the user"],
];

/** All files and links below a folder, without following links. */
function walk(folder) {
  return readdirSync(folder, { withFileTypes: true }).flatMap((entry) => {
    const path = join(folder, entry.name);
    return entry.isDirectory() ? walk(path) : [path];
  });
}

/** Rules of one skill: every line of its "## Rules" section has to be one. */
export function readRules(text) {
  const section = /^## Rules\n([\s\S]*?)(?=^## |(?![\s\S]))/m.exec(text)?.[1];
  if (section === undefined) return;
  return section.split("\n").filter((line) => line.trim()).map((line) => {
    const match = RULE.exec(line);
    if (!match) return { line, bad: true };
    const [, skill, name, rule, source, year, month] = match;
    return { line, skill, id: `${skill}.${name}`, rule, source, year: Number(year), month: Number(month) };
  });
}

export function validate(root, now = new Date()) {
  const errors = [];
  const warnings = [];
  const rules = [];
  const ids = new Set();
  const read = (path) => readFileSync(join(root, path), "utf8").replaceAll("\r\n", "\n");
  const done = () => ({ errors, warnings, rules });

  if (!existsSync(join(root, "skills"))) return errors.push("skills/: folder is missing"), done();
  const entries = readdirSync(join(root, "skills"), { withFileTypes: true });
  const names = entries.filter((entry) => entry.isDirectory()).map((entry) => entry.name);
  if (!names.length) errors.push("skills/: no skills");

  for (const path of walk(join(root, "skills"))) {
    const file = relative(root, path).replaceAll(sep, "/");
    if (lstatSync(path).isSymbolicLink()) errors.push(`${file}: symbolic links are not allowed`);
    else if (!file.endsWith(".md")) errors.push(`${file}: only Markdown files are allowed in skills/`);
  }

  for (const name of names) {
    const file = `skills/${name}/SKILL.md`;
    const fail = (message) => errors.push(`${file}: ${message}`);
    if (!existsSync(join(root, file))) {
      fail("file is missing");
      continue;
    }
    const text = read(file);
    const front = /^---\nname: (.+)\ndescription: (.+)\n---\n/.exec(text);
    if (!front) fail("must start with a name line and a description line between --- lines");
    else {
      if (front[1] !== name) fail(`name "${front[1]}" is not the folder name`);
      if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(name) || name.length > 64) fail("name needs lower case letters, digits and single hyphens, 64 at most");
      if (!front[2].includes("Use when")) fail('description has no "Use when"');
      if (front[2].length > LIMITS.description) fail(`description is longer than ${LIMITS.description} characters`);
    }
    // Without the empty part after the last line break.
    const lines = text.replace(/\n$/, "").split("\n").length;
    if (lines > LIMITS.lines) fail(`${lines} lines, the limit is ${LIMITS.lines}`);
    if (Buffer.byteLength(text) > LIMITS.bytes) fail(`${Buffer.byteLength(text)} bytes, the limit is ${LIMITS.bytes}`);

    const found = readRules(text);
    if (found?.length === 0) fail("the Rules section is empty");
    for (const rule of found ?? []) {
      const id = rule.id ?? /^- \[([a-z0-9.-]+)\]/.exec(rule.line)?.[1];
      if (id) ids.add(id);
      if (rule.bad) {
        fail(`not a rule: "${rule.line.slice(0, 80)}". Format: - [skill.rule-name] Text. Source: https://... verified: YYYY-MM`);
        continue;
      }
      if (rule.skill !== name) fail(`${rule.id}: the id must start with "${name}."`);
      if (rules.some((other) => other.id === rule.id)) fail(`${rule.id}: the id is used twice`);
      if (!/[.!?]$/.test(rule.rule)) fail(`${rule.id}: the text must end with a full stop before "Source:"`);
      if (rule.rule.length > LIMITS.ruleText) fail(`${rule.id}: ${rule.rule.length} characters, the limit is ${LIMITS.ruleText}`);
      if (!URL.canParse(rule.source) || new URL(rule.source).protocol !== "https:") fail(`${rule.id}: the source must be a https link`);
      const age = now.getUTCFullYear() * 12 + now.getUTCMonth() + 1 - (rule.year * 12 + rule.month);
      if (rule.month < 1 || rule.month > 12) fail(`${rule.id}: month ${rule.month} does not exist`);
      else if (age < -1) fail(`${rule.id}: the verified month is in the future`);
      else if (age > LIMITS.staleMonths) warnings.push(`${file}: ${rule.id} was verified ${age} months ago, read the source again`);
      rules.push(rule);
    }
  }

  for (const file of globSync("{skills/**/*.md,README.md}", { cwd: root }).map((path) => path.replaceAll(sep, "/"))) {
    if (lstatSync(join(root, file)).isSymbolicLink()) continue;
    const text = read(file);
    for (const [pattern, why] of BANNED) {
      const hit = pattern.exec(text);
      if (hit) errors.push(`${file}: "${hit[0]}" ${why}`);
    }
    const prose = text.replace(/```[\s\S]*?```/g, "");
    const home = file.startsWith("skills/") ? join(root, ...file.split("/").slice(0, 2)) : root;
    for (const [, target] of prose.replace(/`[^`\n]*`/g, "").matchAll(/\]\((?![a-z]+:|#)([^)#\s]+)/g)) {
      const path = resolve(root, dirname(file), target);
      if (path !== home && !path.startsWith(resolve(home) + sep)) errors.push(`${file}: link ${target} leaves the folder`);
      else if (!existsSync(path)) errors.push(`${file}: link ${target} does not exist`);
    }
    // An id of this pack that is mentioned anywhere has to exist.
    for (const [id, skill] of text.matchAll(/(?<![\w./-])([a-z0-9-]+)\.[a-z0-9]+(?:-[a-z0-9]+)*(?![\w./(-])/g)) {
      if (names.includes(skill) && !ids.has(id)) errors.push(`${file}: rule ${id} does not exist`);
    }
  }

  const router = names.find((name) => name.endsWith("-router"));
  if (!router) errors.push("skills/: no router skill");
  else if (existsSync(join(root, "skills", router, "SKILL.md"))) {
    const text = read(`skills/${router}/SKILL.md`);
    for (const name of names) if (name !== router && !text.includes(`\`${name}\``)) errors.push(`skills/${router}/SKILL.md: does not mention \`${name}\``);
  }

  for (const file of globSync("fixtures/*", { cwd: root })) {
    if (!ids.has(basename(file, ".html"))) errors.push(`${file.replaceAll(sep, "/")}: no rule has this id`);
  }

  manifests(root, errors);
  return done();
}

function manifests(root, errors) {
  const json = (file) => {
    try {
      return JSON.parse(readFileSync(join(root, file), "utf8"));
    } catch (error) {
      errors.push(`${file}: ${error.code === "ENOENT" ? "file is missing" : "is not valid JSON"}`);
    }
  };
  const plugin = json(".claude-plugin/plugin.json");
  const market = json(".claude-plugin/marketplace.json");
  const version = json("package.json")?.version;
  if (plugin) {
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(plugin.name ?? "")) errors.push(".claude-plugin/plugin.json: name needs lower case letters, digits and hyphens");
    if (!plugin.description) errors.push(".claude-plugin/plugin.json: description is missing");
    if (plugin.version !== version) errors.push(`.claude-plugin/plugin.json: version ${plugin.version} is not ${version} from package.json`);
  }
  if (plugin && market) {
    const entry = Array.isArray(market.plugins) ? market.plugins.find((item) => item?.name === plugin.name) : undefined;
    if (!entry) errors.push(`.claude-plugin/marketplace.json: does not list the plugin ${plugin.name}`);
    else {
      if (entry.version !== plugin.version) errors.push(`.claude-plugin/marketplace.json: version ${entry.version} is not ${plugin.version}`);
      if (typeof entry.source !== "string" || !existsSync(join(root, entry.source, "skills"))) errors.push(`.claude-plugin/marketplace.json: source ${JSON.stringify(entry.source)} has no skills folder`);
    }
  }
}

/** Ask each source once. Only with --links, because a test run should not depend on the network. */
async function checkLinks(rules) {
  const sources = [...new Set(rules.map((rule) => rule.source).filter(Boolean))];
  const broken = [];
  for (let i = 0; i < sources.length; i += 8) {
    await Promise.all(sources.slice(i, i + 8).map(async (source) => {
      try {
        const answer = await fetch(source, { headers: { "accept-language": "en" }, signal: AbortSignal.timeout(20_000) });
        await answer.body?.cancel();
        if (answer.status !== 200) broken.push(`${source}: answers ${answer.status}`);
        else if (answer.url !== source) broken.push(`${source}: moved to ${answer.url}`);
      } catch (error) {
        broken.push(`${source}: ${error.cause?.code ?? error.name}`);
      }
    }));
  }
  return { count: sources.length, broken };
}

async function main(args) {
  const folders = args.filter((arg) => !arg.startsWith("-"));
  if (folders.length > 1 || args.some((arg) => arg.startsWith("-") && arg !== "--links") || (folders[0] && !existsSync(folders[0]))) {
    console.error("Usage: node scripts/validate.mjs [folder] [--links]");
    return 2;
  }
  const { errors, warnings, rules } = validate(resolve(folders[0] ?? "."));
  if (args.includes("--links")) {
    const { count, broken } = await checkLinks(rules);
    errors.push(...broken);
    console.log(`${count} sources asked, ${broken.length} with a problem`);
  }
  for (const warning of warnings) console.log(`warning  ${warning}`);
  for (const error of errors) console.error(`error    ${error}`);
  console.log(`${new Set(rules.map((rule) => rule.skill)).size} skills with ${rules.length} rules: ${errors.length} error(s), ${warnings.length} warning(s)`);
  return errors.length ? 1 : 0;
}

if (process.argv[1] && import.meta.url === pathToFileURL(realpathSync(process.argv[1])).href) process.exitCode = await main(process.argv.slice(2));
