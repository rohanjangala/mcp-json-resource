import json
import csv

def convert_json_to_csv(json_file_path, csv_file_path):
    """
    Reads structured JSON data, flattens it, and writes it to a CSV file.

    Args:
        json_file_path (str): The path to the input JSON file.
        csv_file_path (str): The path for the output CSV file.
    """
    try:
        with open(json_file_path, 'r', encoding='utf-8') as json_file:
            data = json.load(json_file)
    except FileNotFoundError:
        print(f"Error: The file '{json_file_path}' was not found.")
        return
    except json.JSONDecodeError:
        print(f"Error: The file '{json_file_path}' is not a valid JSON file.")
        return

    # Open the CSV file for writing
    with open(csv_file_path, 'w', newline='', encoding='utf-8') as csv_file:
        csv_writer = csv.writer(csv_file)

        # "Submission At is ommitted as it is not relevant in the CSV output"
        headers = [
            "Name", "Email", "Phone", "Location",
            "Work Availability", "Full-Time Salary Expectation",
            "Work Experiences", "Highest Education Level", "Degrees", "Skills"
        ]
        csv_writer.writerow(headers)

        # Process each person's record from the JSON data
        for person in data:
            # Formatting work experiences into a single string; Example: "Google - Software Engineer | Microsoft - Product Manager"
            work_experiences = ' | '.join([
                f"{exp.get('company', 'N/A')} - {exp.get('roleName', 'N/A')}"
                for exp in person.get('work_experiences', [])
            ])

            # Format educational degrees into a single string
            # Example: "B.S. in Computer Science from MIT | M.S. in AI from Stanford"
            degrees = ' | '.join([
                f"{deg.get('degree', 'N/A')} in {deg.get('subject', 'N/A')} from {deg.get('school', 'N/A')}"
                for deg in person.get('education', {}).get('degrees', [])
            ])

            # Prepare the row with all the details
            row = [
                person.get('name', ''),
                person.get('email', ''),
                person.get('phone', ''),
                person.get('location', ''),
                # person.get('submitted_at', ''),
                ', '.join(person.get('work_availability', [])),
                person.get('annual_salary_expectation', {}).get('full-time', ''),
                work_experiences,
                person.get('education', {}).get('highest_level', ''),
                degrees,
                ', '.join(person.get('skills', []))
            ]
            
            # Write the processed row to the CSV file
            csv_writer.writerow(row)

    print(f"Data has been converted and saved to '{csv_file_path}'.")


if __name__ == '__main__':
    # --- Configuration ---
    # 1. Set the name of your input JSON file
    input_json_file = 'form-submissions.json'
    
    # 2. Set the desired name for your output CSV file
    output_csv_file = 'people_details.csv'
    # -------------------

    convert_json_to_csv(input_json_file, output_csv_file)
    # df.to_csv('data.csv', index=False)