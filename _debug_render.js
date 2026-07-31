// DEBUG — Renders every letter against the ACTUAL files on disk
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
    const elements = {
        letterDate: makeEl(),
        letterQuote: makeEl(),
        letterBody: makeEl(),
        letterCard: makeEl(),
        prevLetter: makeEl(),
        nextLetter: makeEl()
    };

    const context = {
        document: {
            getElementById: (i) => elements[i] || null,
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

    return {
        date: elements.letterDate.textContent,
        quote: elements.letterQuote.textContent,
        bodyLength: elements.letterBody.innerHTML.length,
        bodyPreview: elements.letterBody.innerHTML.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim().slice(0, 120)
    };
}

console.log("=== RENDER ALL 17 LETTERS ===");
for (let i = 1; i <= 17; i++) {
    const r = renderLetter(i);
    if (r.error) {
        console.log(`\n[${i}] ERROR: ${r.error}`);
    } else {
        console.log(`\n[${i}] ${r.date} | body chars: ${r.bodyLength}`);
        console.log(`    -> ${r.bodyPreview}`);
    }
}

