const studentForm = document.getElementById("student-form");
const studentNameInput = document.getElementById("student-name");
const rollNumberInput = document.getElementById("roll-number");
const studentList = document.getElementById("student-list");
const totalStudentsDisplay = document.getElementById("total-students");
const presentCountDisplay = document.getElementById("present-count");
const absentCountDisplay = document.getElementById("absent-count");

const students = [];

studentForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = studentNameInput.value.trim();
    const rollNumber = rollNumberInput.value.trim();

    if (!name || !rollNumber) {
        return;
    }

    students.push({
        name,
        rollNumber,
        attendance: "",
    });

    studentForm.reset();
    renderStudents();
    studentNameInput.focus();
});

function renderStudents() {
    studentList.replaceChildren();

    if (students.length === 0) {
        const emptyRow = document.createElement("tr");
        const emptyCell = document.createElement("td");
        emptyCell.colSpan = 3;
        emptyCell.className = "empty-message";
        emptyCell.textContent = "No students added yet.";
        emptyRow.appendChild(emptyCell);
        studentList.appendChild(emptyRow);
    }

    students.forEach((student, index) => {
        const row = document.createElement("tr");
        const nameCell = document.createElement("td");
        const rollNumberCell = document.createElement("td");
        const attendanceCell = document.createElement("td");
        const attendanceSelect = document.createElement("select");

        nameCell.textContent = student.name;
        rollNumberCell.textContent = student.rollNumber;
        attendanceSelect.setAttribute(
            "aria-label",
            `Attendance for ${student.name}, roll number ${student.rollNumber}`
        );

        const placeholderOption = document.createElement("option");
        placeholderOption.value = "";
        placeholderOption.textContent = "Mark attendance";
        placeholderOption.disabled = true;
        placeholderOption.selected = student.attendance === "";
        attendanceSelect.appendChild(placeholderOption);

        ["Present", "Absent"].forEach((status) => {
            const option = document.createElement("option");
            option.value = status;
            option.textContent = status;
            option.selected = student.attendance === status;
            attendanceSelect.appendChild(option);
        });

        attendanceSelect.addEventListener("change", () => {
            students[index].attendance = attendanceSelect.value;
            updateAttendanceCounts();
        });

        attendanceCell.appendChild(attendanceSelect);
        row.append(nameCell, rollNumberCell, attendanceCell);
        studentList.appendChild(row);
    });

    updateAttendanceCounts();
}

function updateAttendanceCounts() {
    const presentCount = students.filter(
        (student) => student.attendance === "Present"
    ).length;
    const absentCount = students.filter(
        (student) => student.attendance === "Absent"
    ).length;

    totalStudentsDisplay.textContent = students.length;
    presentCountDisplay.textContent = presentCount;
    absentCountDisplay.textContent = absentCount;
}
