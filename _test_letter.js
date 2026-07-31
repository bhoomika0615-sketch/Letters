// TEMPORARY TEST HARNESS — simulates browser DOM to test letter rendering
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
        setTimeout: () => 0,   // do NOT run timers -> opacity stays at whatever set
        setInterval: () => 0,
        console,
        alert() {}
    };

    vm.createContext(context);
    vm.runInContext(fs.readFileSync("letter-data.js", "utf8"), context);
    try {
        vm.runInContext(fs.readFileSync("letter.js", "utf8"), context);
        console.log(`\n[URL: letter.html${search}]`);
        console.log("  Date :", JSON.stringify(elements.letterDate.textContent));
        console.log("  Quote:", JSON.stringify(elements.letterQuote.textContent));
        console.log("  Body :", elements.letterBody.innerHTML ? "HAS CONTENT" : "(EMPTY)");
        console.log("  Body inline opacity:", elements.letterBody.style.opacity, "<-- set by JS; if '0' content is INVISIBLE until timer fires");
    } catch (err) {
        console.log(`\n[URL: letter.html${search}] RUNTIME ERROR:`, err.message);
    }
}

runTest("?id=1");
runTest("?id=17");
runTest("");               // no id -> the "open letter.html directly" case
runTest("?id=99");         // invalid id

