// TEMPORARY VERIFICATION — confirms the letter content is ALWAYS visible
const fs = require("fs");
const vm = require("vm");

function makeEl() {
    const el = {
        style: {},
        textContent: "",
        innerHTML: "",
        classList: { _set: new Set(), add(c){ this._set.add(c); }, remove(c){ this._set.delete(c); }, toggle(){}, contains(c){ return this._set.has(c); } },
        addEventListener() {},
        setAttribute() {},
        querySelectorAll(sel) {
            if (sel === "p") {
                const m = this.innerHTML.match(/<p>([\s\S]*?)<\/p>/g) || [];
                return m.map((full) => {
                    const text = full.replace(/<\/?p>/g, "");
                    const p = makeEl();
                    p.textContent = text;
                    return p;
                });
            }
            return [];
        },
        dataset: {},
        href: "#",
        tagName: "DIV"
    };
    return el;
}

function runTest(search) {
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
            getElementById: (id) => elements[id] || null,
            body: makeEl(),
            addEventListener() {}
        },
        window: {
            location: { search, href: "" },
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
                s.slice(1).split("&").forEach(p => {
                    const kv = p.split("=");
                    m.set(kv[0], kv[1] || null);
                });
            }
            return { get: (k) => m.get(k) || null };
        },
        parseInt,
        setTimeout: () => 0, // no timers needed — content must be visible immediately
        setInterval: () => 0,
        console,
        alert() {}
    };

    vm.createContext(context);
    vm.runInContext(fs.readFileSync("letter-data.js", "utf8"), context);
    vm.runInContext(fs.readFileSync("letter.js", "utf8"), context);

    const passed = elements.letterBody.style.opacity === "1" &&
                   elements.letterDate.style.opacity === "1" &&
                   elements.letterQuote.style.opacity === "1" &&
                   elements.letterBody.innerHTML.includes("<p>");

    console.log(`\n[URL: letter.html${search || "(no id)"}]`);
    console.log("  Date :", JSON.stringify(elements.letterDate.textContent));
    console.log("  Body :", elements.letterBody.innerHTML ? "HAS CONTENT ✓" : "EMPTY ✗");
    console.log("  body opacity:", elements.letterBody.style.opacity, "| date:", elements.letterDate.style.opacity, "| quote:", elements.letterQuote.style.opacity);
    console.log("  VISIBLE IMMEDIATELY:", passed ? "YES ✓✓✓" : "NO ✗");
}

runTest("?id=1");
runTest("?id=17");
runTest("");          // no id → should fall back to Letter 1, NOT "not found"
runTest("?id=abc");   // invalid id → should fall back to Letter 1

