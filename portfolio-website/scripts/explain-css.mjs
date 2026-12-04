import fs from "node:fs";
import path from "node:path";
import process from "node:process";

const args = process.argv.slice(2);
const inputArg = args.find((arg) => !arg.startsWith("--"));
const inputFile = inputArg || "src/style.css";
const outputArg = args.find((arg) => arg.startsWith("--output="));
const outputFile = outputArg
  ? outputArg.slice("--output=".length)
  : `${path.basename(inputFile, path.extname(inputFile))}.line-guide.md`;

const propertyDescriptions = {
  "align-items": "Aligns flex or grid items along the cross axis.",
  "backdrop-filter": "Blurs and filters content behind the element.",
  "background": "Sets the element's background color or background image.",
  "border": "Defines a border's width, style, and color.",
  "border-radius": "Rounds the element's corners.",
  "bottom": "Positions or offsets the element from the bottom.",
  "box-shadow": "Adds a shadow around or inside the element.",
  "clip-path": "Shows only the selected part of the element.",
  "color": "Sets the text or foreground color.",
  "display": "Defines how the element participates in layout.",
  "filter": "Applies visual effects such as blur or brightness.",
  "font-family": "Chooses the font family used for text.",
  "font-size": "Sets the size of the text.",
  "font-weight": "Controls how thick or bold text appears.",
  "gap": "Sets the space between grid or flex items.",
  "grid-template-columns": "Defines the columns in a grid layout.",
  "height": "Sets the element's height.",
  "justify-content": "Aligns grid or flex items along the main axis.",
  "justify-self": "Aligns one grid item within its own grid area.",
  "left": "Positions or offsets the element from the left.",
  "letter-spacing": "Controls space between letters.",
  "line-height": "Sets the height of each line of text.",
  "margin": "Adds space outside the element.",
  "max-height": "Limits how tall the element can become.",
  "max-width": "Limits how wide the element can become.",
  "min-height": "Sets the minimum height of the element.",
  "min-width": "Sets the minimum width of the element.",
  "object-fit": "Controls how replaced content fits inside its box.",
  "opacity": "Controls element transparency.",
  "overflow": "Controls how content behaves outside its box.",
  "padding": "Adds space inside the element.",
  "place-items": "Aligns items on both grid axes.",
  "position": "Defines the element's positioning method.",
  "right": "Positions or offsets the element from the right.",
  "text-align": "Aligns text horizontally.",
  "text-decoration": "Adds or removes decoration such as underlines.",
  "text-transform": "Transforms text capitalization.",
  "top": "Positions or offsets the element from the top.",
  "transform": "Rotates, scales, moves, or skews the element.",
  "transform-origin": "Defines the point around which transforms occur.",
  "transition": "Animates changes to one or more properties.",
  "width": "Sets the element's width.",
  "z-index": "Controls which positioned element appears in front.",
};

function describeProperty(property, value) {
  const known = propertyDescriptions[property];
  if (known) {
    return `${known} Value: \`${value}\`.`;
  }
  return `CSS property \`${property}\` is set to \`${value}\`.`;
}

function describeSelector(selector) {
  if (selector.startsWith("@media")) {
    return "Starts a media query. The nested rules apply only when this viewport condition matches.";
  }
  if (selector.startsWith("@keyframes")) {
    return "Defines an animation sequence with named progress stages.";
  }
  if (selector.startsWith("@")) {
    return `Defines a CSS at-rule: \`${selector}\`.`;
  }
  if (selector.startsWith(":root")) {
    return "Defines reusable global CSS variables on the document root.";
  }
  if (selector.includes(".portfolio-app.dark")) {
    return "Defines the portfolio's dark-theme variable overrides.";
  }
  if (selector.includes(":hover")) {
    return "Applies these styles while the element is hovered.";
  }
  if (selector.includes("::")) {
    return "Targets a generated or pseudo-element of the selected element.";
  }
  if (selector.includes(":")) {
    return "Targets an element in the selected CSS state or position.";
  }
  if (selector.includes(".")) {
    return `Targets elements with the class or classes in \`${selector}\`.`;
  }
  if (selector.includes("#")) {
    return "Targets the element with the matching ID.";
  }
  return `Targets the matching HTML element or element group: \`${selector}\`.`;
}

function lineExplanation(line) {
  const trimmed = line.trim();
  if (!trimmed || trimmed === "{" || trimmed === "}") {
    return null;
  }

  if (trimmed.startsWith("/*") || trimmed.endsWith("*/") || trimmed.startsWith("//")) {
    return `Comment: ${trimmed.replace(/^[/ *]+|[*/]+$/g, "").trim()}`;
  }

  if (trimmed.endsWith("{")) {
    const selector = trimmed.slice(0, -1).trim();
    return describeSelector(selector);
  }

  const declaration = trimmed.match(/^(-{0,2}[a-zA-Z][\w-]*):\s*(.+?);?\s*$/);
  if (declaration) {
    const [, property, value] = declaration;
    if (property.startsWith("--")) {
      return `Defines the reusable CSS variable \`${property}\` with value \`${value.replace(/;$/, "")}\`.`;
    }
    return describeProperty(property, value.replace(/;$/, ""));
  }

  return null;
}

const absoluteInput = path.resolve(inputFile);
if (!fs.existsSync(absoluteInput)) {
  console.error(`File not found: ${absoluteInput}`);
  process.exit(1);
}

const lines = fs.readFileSync(absoluteInput, "utf8").split(/\r?\n/);
const explained = [];

for (let index = 0; index < lines.length; index += 1) {
  const explanation = lineExplanation(lines[index]);
  if (explanation) {
    explained.push({ line: index + 1, code: lines[index].trim(), explanation });
  }
}

const heading = `# Important CSS Line Guide: ${path.basename(inputFile)}\n\n`;
const sourceLine = `Source: \`${inputFile}\`\n\n`;
const tableHeader = "| Line | Code | Explanation |\n|---:|---|---|\n";
const tableRows = explained
  .map(
    ({ line, code, explanation }) =>
      `| ${line} | \`${code.replace(/`/g, "\\`")}\` | ${explanation} |`,
  )
  .join("\n");

fs.writeFileSync(outputFile, `${heading}${sourceLine}${tableHeader}${tableRows}\n`, "utf8");
console.log(
  `Created ${outputFile} with ${explained.length} important explanations from ${lines.length} lines.`,
);
