import csv
import re

def extract_teacher_schedule(file_path, teacher_name):
    """Extract schedule for a specific teacher from the CSV file."""
    schedule = []
    
    with open(file_path, 'r', encoding='utf-8') as f:
        reader = csv.reader(f)
        lines = list(reader)
    
    current_date = None
    current_time = None
    
    for i, line in enumerate(lines):
        # Check if line contains date (format: MM/DD(weekday))
        if line and re.match(r'\d{2}/\d{2}\(.+\)', str(line[0])):
            current_date = line[0]
            current_time = None
        
        # Check if line contains time (format: HH:MM - HH:MM)
        elif line and line[0] and re.match(r'\d{1,2}:\d{2}\s*-\s*\d{1,2}:\d{2}', str(line[0])):
            current_time = line[0]
        
        # Check if teacher name appears in this line
        line_str = ' '.join([str(cell) for cell in line if cell])
        if teacher_name in line_str:
            # Look for class info in nearby lines
            class_info = extract_class_info(lines, i, current_date, current_time, teacher_name)
            if class_info:
                schedule.append(class_info)
    
    return schedule

def extract_class_info(lines, line_index, date, time, teacher_name):
    """Extract class information from lines around the teacher's name."""
    # Look backwards for class name (usually 1-3 lines before)
    class_name = None
    for i in range(max(0, line_index - 5), line_index):
        if lines[i]:
            line_str = ' '.join([str(cell) for cell in lines[i] if cell])
            # Look for patterns like "初級I:123", "中級II:45", "J3:10", etc.
            match = re.search(r'(初級[IV]+:\d+|中級[IV]+:\d+|上級[ABC]?:\d+|J\d+:\d+|S:\d+|A:\d+|B:\d+|C:\d+|D:\d+)', line_str)
            if match:
                class_name = match.group(1)
                break
    
    return {
        'date': date,
        'time': time,
        'class': class_name,
        'teacher': teacher_name,
        'line': line_index + 1
    }

if __name__ == '__main__':
    file_path = 'C:\\Users\\f-yoshino\\CascadeProjects\\schedule_unicode.csv'
    teacher_name = '吉野文博'
    
    schedule = extract_teacher_schedule(file_path, teacher_name)
    
    print(f"Found {len(schedule)} classes taught by {teacher_name}:\n")
    for item in schedule:
        print(f"Line {item['line']}: Date: {item['date']}, Time: {item['time']}, Class: {item['class']}")
    
    # Save to CSV
    with open('C:\\Users\\f-yoshino\\CascadeProjects\\extracted_schedule.csv', 'w', encoding='utf-8', newline='') as f:
        writer = csv.DictWriter(f, fieldnames=['date', 'time', 'class', 'teacher', 'line'])
        writer.writeheader()
        writer.writerows(schedule)
    
    print(f"\nSaved to extracted_schedule.csv")
