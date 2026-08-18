# -*- coding: utf-8 -*-
import csv
import re

# Read the CSV file
csv_path = r'C:\Users\f-yoshino\CascadeProjects\schedule_unicode.csv'
teacher_name = "吉野文博"

schedule_data = []
current_date = ""
current_time = ""

with open(csv_path, 'r', encoding='utf-8') as f:
    reader = csv.reader(f)
    rows = list(reader)
    
    for i, row in enumerate(rows):
        # Check if first column contains date (MM/DD pattern)
        if row and row[0]:
            date_match = re.search(r'(\d{2}/\d{2})', row[0])
            if date_match:
                current_date = date_match.group(1)
        
        # Check if second column contains time
        if len(row) > 1 and row[1]:
            time_match = re.search(r'(\d{1,2}:\d{2}\s*-\s*\d{1,2}:\d{2})', row[1])
            if time_match:
                current_time = time_match.group(1)
        
        # Check each cell for the teacher name
        for j, cell in enumerate(row):
            if teacher_name in cell:
                # Extract class info from the cell
                class_match = re.search(r'\*\[([^\]]+)\]', cell)
                class_code = class_match.group(1) if class_match else ""
                
                # Get column name from header (row 2)
                column_name = ""
                if len(rows) > 2 and j < len(rows[2]):
                    column_name = rows[2][j]
                
                schedule_data.append({
                    'date': current_date,
                    'time': current_time,
                    'column': column_name,
                    'class_code': class_code,
                    'class_info': cell.replace('\n', ' ').strip(),
                    'row_number': i + 1
                })

# Output results
print(f"Classes taught by {teacher_name}:")
for item in schedule_data:
    print(f"Date: {item['date']}, Time: {item['time']}, Column: {item['column']}, Class: {item['class_code']}")
    print(f"  Info: {item['class_info']}")
    print()

print(f"Found {len(schedule_data)} classes.")

# Save to CSV
with open(r'C:\Users\f-yoshino\CascadeProjects\yoshino_extracted.csv', 'w', encoding='utf-8', newline='') as f:
    writer = csv.DictWriter(f, fieldnames=['date', 'time', 'column', 'class_code', 'class_info', 'row_number'])
    writer.writeheader()
    writer.writerows(schedule_data)

print("Saved to yoshino_extracted.csv")
