"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.fetchCsv = fetchCsv;
const sync_1 = require("csv-parse/sync");
const promises_1 = require("fs/promises");
const path_1 = __importDefault(require("path"));
// ...existing code...
function normalizeKey(key) {
    return key
        .replace(/\s+/g, "_") // Replace spaces with underscores
        .replace(/"/g, "") // Remove quotes
        .replace(/-/g, "_"); // Replace hyphens with underscores
}
async function fetchCsv() {
    const filePath = path_1.default.join(__dirname, "../public/people_details.csv");
    const fileContent = await (0, promises_1.readFile)(filePath, "utf-8");
    const records = (0, sync_1.parse)(fileContent, {
        columns: true,
        skip_empty_lines: true,
        trim: true,
    });
    // Map and normalize keys and values
    const data = records.map((row) => {
        return {
            Name: row["Name"] || "",
            Email: row["Email"] || "",
            Phone: row["Phone"] || "",
            Location: row["Location"] || "",
            Work_Availability: row["Work Availability"]?.replace(/"/g, "") || "",
            Full_Time_Expectation: row["Full-Time Salary Expectation"]?.replace(/"/g, "") || "",
            Work_Experiences: row["Work Experiences"]?.replace(/"/g, "") || "",
            Highest_Education_Level: row["Highest Education Level"]?.replace(/"/g, "") || "",
            Skills: row["Skills"] || "",
        };
    });
    console.log("CSV data fetched successfully");
    return data;
}
