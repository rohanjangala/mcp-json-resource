import { parse } from "csv-parse/sync";
import { readFile } from "fs/promises";
import path from "path";

// ...existing code...

function normalizeKey(key: string): string {
  return key
    .replace(/\s+/g, "_") // Replace spaces with underscores
    .replace(/"/g, "")    // Remove quotes
    .replace(/-/g, "_");  // Replace hyphens with underscores
}

async function fetchCsv() {
  const filePath = path.join(__dirname, "../public/people_details.csv");
  const fileContent = await readFile(filePath, "utf-8");
  const records = parse(fileContent, {
    columns: true,
    skip_empty_lines: true,
    trim: true,
  });

  // Map and normalize keys and values
  const data = records.map((row: Record<string, string>) => {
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


// async function main() {
//   const peopleDetails = await fetchCsv();
//   console.log("People Details CSV:", peopleDetails);
// }

export { fetchCsv };
