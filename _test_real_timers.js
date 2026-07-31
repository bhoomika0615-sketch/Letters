// TEMPORARY — tests letter.js with REAL setTimeout to simulate a live browser
const fs = require("fs");
const vm = require("vm");

function makeEl() {
    const el = {
        style: {},
        textContent: "",
        innerHTML: "",
        classList: { add() {}, remove() {}, toggle() {}, contains() { return false; } },
        addEventListener() {},
        setAttribute() {},
        querySelectorAll(sel) {
            // parse simple <p> tags out of innerHTML for the letter body
            if (sel === "p") {
                const m = this.innerHTML.match(/<p>([\s\S]*?)<\/p>/g) || [];
                return m.map((full) => {
                    const text = full.replace(/<\/?p>/g, "");
                    const p = makeEl();
                    p.textContent = text;
                    p.tagName = "P";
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
    return new Promise((resolve) => {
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
            setTimeout: setTimeout, // REAL timers
            setInterval: () => 0,
            console,
            alert() {}
        };

        vm.createContext(context);
        try {
            vm.runInContext(fs.readFileSync("letter-data.js", "utf8"), context);
            vm.runInContext(fs.readFileSync("letter.js", "utf8"), context);
        } catch (err) {
            console.log(`[URL: letter.html${search}] LOAD ERROR:`, err.message);
            resolve();
            return;
        }

        console.log(`\n[URL: letter.html${search}]`);
        console.log("  Date :", JSON.stringify(elements.letterDate.textContent));
        console.log("  Quote:", JSON.stringify(elements.letterQuote.textContent));
        console.log("  Body :", elements.letterBody.innerHTML ? "HAS CONTENT" : "(EMPTY)");

        // Check opacity immediately
        console.log("  t=0     body opacity:", elements.letterBody.style.opacity, "| quote opacity:", elements.letterQuote.style.opacity);

        setTimeout(() => {
            console.log("  t=1300  body opacity:", elements.letterBody.style.opacity, "(should be '1' -> visible)");
            console.log("  t=1300  body text preview:", JSON.stringify(elements.letterBody.textContent.slice(0, 60)));
            resolve();
        }, 1300);
    });
}

(async () => {
    await runTest("?id=1");
    await runTest("?id=17");
    process.exit(0);
})();

