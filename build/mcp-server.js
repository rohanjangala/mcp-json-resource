"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const promises_1 = require("fs/promises");
const path_1 = __importDefault(require("path"));
async function fetchJson() {
    const filePath = path_1.default.join(__dirname, "../public/form-submissions.json");
    const fileContent = await (0, promises_1.readFile)(filePath, "utf-8");
    const json = JSON.parse(fileContent);
    console.log("JSON data fetched successfully");
    return json;
}
async function main() {
    const formSubmissions = await fetchJson();
    // console.log("Form Submissions JSON:", formSubmissions);
}
main();
