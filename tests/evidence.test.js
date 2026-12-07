
const fs = require("fs");
const path = require("path");

describe("Digital Alibi Evidence Tests", () => {

    const script = fs.readFileSync(
        path.join(__dirname, "../script.js"),
        "utf8"
    );

    test("Should contain CCTV Footage evidence", () => {
        expect(script).toContain("CCTV Footage");
    });

    test("Should contain Electronic Access Log evidence", () => {
        expect(script).toContain("Electronic Access Log");
    });

    test("Should contain Recovered Messages evidence", () => {
        expect(script).toContain("Recovered Messages");
    });

    test("Should contain Laboratory Notes evidence", () => {
        expect(script).toContain("Laboratory Notes");
    });

    test("Should contain suspect investigation function", () => {
        expect(script).toContain("function showSuspect");
    });

    test("Should contain evidence inspection function", () => {
        expect(script).toContain("function inspectEvidence");
    });

});
