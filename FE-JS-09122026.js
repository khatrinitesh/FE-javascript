// The global `window` object represents the current browser window.
console.group("Window object");

console.log("Is this window closed?", window.closed);
console.log("Document title:", window.document.title);
console.log("Viewport size:", `${window.innerWidth} × ${window.innerHeight}`);
console.log("Browser window size:", `${window.outerWidth} × ${window.outerHeight}`);
console.log("Current URL:", window.location.href);
console.log("History entries available:", window.history.length);
console.log("Browser:", window.navigator.userAgent);
console.log("Screen size:", `${window.screen.width} × ${window.screen.height}`);
console.log("Scroll position:", window.scrollX, window.scrollY);
console.log("Number of frames:", window.frames.length);
console.log("Name of this window:", window.name);
console.log("Is this the top-level window?", window.top === window);
console.log("Parent window:", window.parent);
console.log("Containing frame (null when not in an iframe):", window.frameElement);
console.log("Window that opened this one (null if none):", window.opener);

console.groupEnd();

// localStorage survives browser restarts; sessionStorage lasts for this tab's session.
const exampleStorageKey = `window-object-example-${Date.now()}`;

window.localStorage.setItem(exampleStorageKey, "saved across sessions");
console.log("localStorage value:", window.localStorage.getItem(exampleStorageKey));
window.localStorage.removeItem(exampleStorageKey);

window.sessionStorage.setItem(exampleStorageKey, "saved for this session");
console.log("sessionStorage value:", window.sessionStorage.getItem(exampleStorageKey));
window.sessionStorage.removeItem(exampleStorageKey);

// `window.console` is the Console object; these are equivalent:
window.console.log("Hello from window.console");
console.log("Hello from console");

// `defaultStatus` and `status` are deprecated; avoid using them.

// History object examples. These navigate, so run one only when you intend to leave this page.
console.log("History list length:", window.history.length);

// window.history.back();    // Go to the previous page, if there is one.
// window.history.forward(); // Go to the next page, if there is one.
// window.history.go(-2);    // Go back two entries.
// window.history.go(1);     // Go forward one entry.
// window.history.go(0);     // Reload the current page.

// Location object properties describe the current page's URL.
console.group("Location object");
console.log("Full URL:", window.location.href);
console.log("Protocol:", window.location.protocol);
console.log("Hostname:", window.location.hostname);
console.log("Host (hostname and port):", window.location.host);
console.log("Port:", window.location.port);
console.log("Path:", window.location.pathname);
console.log("Query string:", window.location.search);
console.log("Anchor:", window.location.hash);
console.log("Origin:", window.location.origin);
console.groupEnd();

// These methods navigate or reload, so run one only when you intend to leave this page.
// window.location.assign("https://example.com/");  // Navigate; Back returns to this page.
// window.location.replace("https://example.com/"); // Navigate without keeping this page in history.
// window.location.reload();                        // Reload this page.
// window.location.href = "https://example.com/";    // Also navigates to a new URL.

// Navigator object properties provide browser and device information.
console.group("Navigator object");
console.log("Cookies enabled:", window.navigator.cookieEnabled);
console.log("Browser language:", window.navigator.language);
console.log("Browser online:", window.navigator.onLine);
console.log("User agent:", window.navigator.userAgent);
console.log("Geolocation available:", "geolocation" in window.navigator);
console.groupEnd();

// Request location only in response to a user action and with their permission.
// if ("geolocation" in window.navigator) {
//   window.navigator.geolocation.getCurrentPosition(
//     ({ coords }) => console.log("Coordinates:", coords.latitude, coords.longitude),
//     (error) => console.error("Could not get location:", error.message)
//   );
// }

// Avoid deprecated navigator properties/methods: appCodeName, appName, appVersion,
// platform, product, javaEnabled(). taintEnabled() was removed.

// Screen object properties describe the display available to the browser.
console.group("Screen object");
console.log("Screen dimensions:", `${window.screen.width} × ${window.screen.height}`);
console.log("Available screen area:", `${window.screen.availWidth} × ${window.screen.availHeight}`);
console.log("Color depth:", window.screen.colorDepth, "bits");
console.log("Pixel depth:", window.screen.pixelDepth, "bits per pixel");
console.groupEnd();

// String method examples. String methods return new values; they do not change the original string.
const sampleText = "  JavaScript makes strings useful! JavaScript  ";
const cleanText = sampleText.trim();
const emoji = "A😀B";

console.group("String reference");
console.log("Original:", sampleText);
console.log("Length (UTF-16 code units):", sampleText.length);
console.log("at(-1):", cleanText.at(-1));
console.log("charAt(0):", cleanText.charAt(0));
console.log("charCodeAt(1):", cleanText.charCodeAt(1));
console.log("codePointAt(1) for emoji:", emoji.codePointAt(1));
console.log("concat:", "Hello".concat(", ", "world!"));
console.log("constructor is String:", cleanText.constructor === String);
console.log("endsWith:", cleanText.endsWith("JavaScript"));
console.log("fromCharCode:", String.fromCharCode(9731));
console.log("includes:", cleanText.includes("strings"));
console.log("indexOf:", cleanText.indexOf("JavaScript"));
console.log("lastIndexOf:", cleanText.lastIndexOf("JavaScript"));
console.log("localeCompare:", "apple".localeCompare("banana"));
console.log("match:", cleanText.match(/JavaScript/g));
console.log("matchAll:", Array.from(cleanText.matchAll(/JavaScript/g)));
console.log("padEnd:", "Hi".padEnd(5, "."));
console.log("padStart:", "42".padStart(5, "0"));
console.log("String.prototype has includes:", typeof String.prototype.includes === "function");
console.log("repeat:", "ha".repeat(3));
console.log("replace (first match):", cleanText.replace("JavaScript", "JS"));
console.log("replaceAll:", cleanText.replaceAll("JavaScript", "JS"));
console.log("search:", cleanText.search(/strings/));
console.log("slice:", cleanText.slice(0, 10));
console.log("split:", "red,green,blue".split(","));
console.log("startsWith:", cleanText.startsWith("JavaScript"));
console.log("substring:", cleanText.substring(0, 10));
console.log("toLocaleLowerCase:", "I".toLocaleLowerCase());
console.log("toLocaleUpperCase:", "hello".toLocaleUpperCase());
console.log("toLowerCase:", "HELLO".toLowerCase());
console.log("toUpperCase:", "hello".toUpperCase());
console.log("trim:", sampleText.trim());
console.log("trimEnd:", sampleText.trimEnd());
console.log("trimStart:", sampleText.trimStart());

const stringObject = new String("example");
console.log("toString:", stringObject.toString());
console.log("valueOf (primitive value):", stringObject.valueOf());

if (typeof cleanText.isWellFormed === "function") {
  const malformedText = "\uD800";
  console.log("isWellFormed:", malformedText.isWellFormed());
  console.log("toWellFormed:", malformedText.toWellFormed());
}

// `substr()` is deprecated; use `slice()` or `substring()` instead.
// sampleText.substr(2, 10);
console.groupEnd();

async function runStatementExamples() {
  console.group("JavaScript statements");

  // let can be reassigned; const cannot be reassigned.
  let score = 1;
  score += 1;
  const maxScore = 10;
  console.log("let and const:", score, "of", maxScore);

  // var is function-scoped; prefer let or const in modern code.
  var legacyMessage = "Declared with var";
  console.log("var:", legacyMessage);

  if (score < maxScore) {
    console.log("if: keep going");
  } else if (score === maxScore) {
    console.log("else if: maximum reached");
  } else {
    console.log("else: score exceeded maximum");
  }

  let countdown = 2;
  do {
    console.log("do...while:", countdown);
    countdown -= 1;
  } while (countdown > 0);

  for (let index = 0; index < 3; index += 1) {
    if (index === 1) continue;
    console.log("for (continue skips 1):", index);
  }

  for (const key in { first: "A", second: "B" }) {
    console.log("for...in key:", key);
  }

  for (const color of ["red", "green", "blue"]) {
    console.log("for...of value:", color);
    if (color === "green") break;
  }

  let attempts = 0;
  while (attempts < 2) {
    attempts += 1;
    console.log("while:", attempts);
  }

  const day = "Saturday";
  switch (day) {
    case "Saturday":
    case "Sunday":
      console.log("switch: weekend");
      break;
    default:
      console.log("switch: weekday");
  }

  function add(a, b) {
    return a + b;
  }
  console.log("function and return:", add(2, 3));

  class Greeter {
    constructor(name) {
      this.name = name;
    }

    greet() {
      return `Hello, ${this.name}!`;
    }
  }
  console.log("class:", new Greeter("Sam").greet());

  function* makeNumbers() {
    yield 1;
    yield 2;
  }
  console.log("function* generator:", [...makeNumbers()]);

  async function getMessage() {
    return await Promise.resolve("Async result");
  }
  console.log("async function and await:", await getMessage());

  async function* makeAsyncNumbers() {
    yield 10;
    yield 20;
  }
  for await (const number of makeAsyncNumbers()) {
    console.log("for await...of / async function*:", number);
  }

  try {
    throw new Error("Example error");
  } catch (error) {
    console.log("catch:", error.message);
  } finally {
    console.log("finally: runs after try/catch");
  }

  // `debugger;` pauses here when developer tools are open; uncomment to try it.
  // debugger;

  // Module-only examples; use these in a JavaScript module, not a classic script:
  // import { name } from "./module.js";
  // import config from "./config.json" with { type: "json" }; // import attribute

  // Explicit resource management examples; these require runtime support:
  // using resource = { [Symbol.dispose]() { console.log("disposed"); } };
  // await using resource = {
  //   [Symbol.asyncDispose]: async () => console.log("disposed asynchronously")
  // };

  console.groupEnd();
}

runStatementExamples();
