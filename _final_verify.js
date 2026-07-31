// FINAL VERIFICATION — confirm all 17 letters contain YOUR custom content
const fs = require("fs");
const vm = require("vm");

function makeEl() {
    return {
        style: {},
        textContent: "",
        innerHTML: "",
        classList: { add() {}, remove() {}, toggle() {}, contains() { return false; } },
        addEventListener() {},
        setAttribute() {},
        querySelectorAll() { return []; },
        dataset: {},
        href: "#"
    };
}

function renderLetter(id) {
    const els = {
        letterDate: makeEl(),
        letterQuote: makeEl(),
        letterBody: makeEl(),
        letterCard: makeEl(),
        prevLetter: makeEl(),
        nextLetter: makeEl()
    };
    const context = {
        document: {
            getElementById: (i) => els[i] || null,
            body: makeEl(),
            addEventListener() {}
        },
        window: {
            location: { search: "?id=" + id, href: "" },
            addEventListener() {}
        },
        localStorage: {
            _data: {},
            getItem(k) { return this._data[k] || null; },
            setItem(k, v) { this._data[k] = String(v); },
            removeItem(k) { delete this._data[k]; }
        },
        URLSearchParams: function (s) {
            const m = new Map();
            if (s && s.startsWith("?")) {
                s.slice(1).split("&").forEach(p => { const kv = p.split("="); m.set(kv[0], kv[1] || null); });
            }
            return { get: (k) => m.get(k) || null };
        },
        parseInt,
        setTimeout: () => 0,
        setInterval: () => 0,
        console,
        alert() {}
    };

    try {
        vm.createContext(context);
        vm.runInContext(fs.readFileSync("letter-data.js", "utf8"), context);
        vm.runInContext(fs.readFileSync("letter.js", "utf8"), context);
    } catch (err) {
        return { error: err.message };
    }
    return { date: els.letterDate.textContent, body: els.letterBody.innerHTML };
}

console.log("=== CHECKING ALL 17 LETTERS HAVE CONTENT ===");
let allOk = true;
for (let i = 1; i <= 17; i++) {
    const r = renderLetter(i);
    const hasBody = r.body && r.body.includes("<p>") && r.body.length > 50;
    if (!r.error && hasBody) {
        console.log(`Letter ${i}: OK (${r.body.length} chars) — ${r.date}`);
    } else {
        allOk = false;
        console.log(`Letter ${i}: FAIL ${r.error ? r.error : "empty body"}`);
    }
}

// Specifically confirm letter 17 custom line
const l17 = renderLetter(17);
const hasHappyBirthday = l17.body.includes("HAPPPYYYYYYY BIRTHDAYYYYY LOVVEEEEE");
console.log("\n=== LETTER 17 SPECIFIC CHECK ===");
console.log("Contains 'HAPPPYYYYYYY BIRTHDAYYYYY LOVVEEEEE':", hasHappyBirthday ? "YES ✓" : "NO ✗");

// Confirm letter 3 & 5 previously-broken paragraphs now render
const l3 = renderLetter(3);
console.log("\n=== LETTER 3 CHECK (had missing comma) ===");
console.log("Contains 'i miss those':", l3.body.includes("i miss those") ? "YES ✓" : "NO ✗");
const l5 = renderLetter(5);
console.log("=== LETTER 5 CHECK (had missing comma) ===");
console.log("Contains 'like the types uh hyped me up':", l5.body.includes("like the types uh hyped me up") ? "YES ✓" : "NO ✗");

console.log("\n" + (allOk ? "ALL LETTERS RENDER YOUR CONTENT ✓✓✓" : "SOME LETTERS STILL BROKEN ✗"));

