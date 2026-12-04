class Student {
    #name;
    #grade1;
    #grade2;
    #grade3;
    #attendance;

    constructor(name, grade1, grade2, grade3, attendance) {
        this.name = name;
        this.grade1 = grade1;
        this.grade2 = grade2;
        this.grade3 = grade3;
        this.attendance = attendance;
    }

    set name(value) {
        if (typeof value !== "string" || value.trim() === "") {
            throw new Error("يجب إدخال اسم الطالب وعدم ترك الحقل فارغاً.");
        }
        this.#name = value.trim();
    }

    get name() {
        return this.#name;
    }

    #validateNumber(value, fieldLabel) {
        if (value === "" || value === null || value === undefined || isNaN(Number(value))) {
            throw new Error(`حقل ${fieldLabel} فارغ، يرجى إدخال رقم بين 0 و 100.`);
        }
        const num = Number(value);
        if (num < 0 || num > 100) {
            throw new Error(`قيمة ${fieldLabel} يجب أن تكون بين 0 و 100.`);
        }
        return num;
    }

    set grade1(value) {
        this.#grade1 = this.#validateNumber(value, "الدرجة الأولى");
    }

    get grade1() {
        return this.#grade1;
    }

    set grade2(value) {
        this.#grade2 = this.#validateNumber(value, "الدرجة الثانية");
    }

    get grade2() {
        return this.#grade2;
    }

    set grade3(value) {
        this.#grade3 = this.#validateNumber(value, "الدرجة الثالثة");
    }

    get grade3() {
        return this.#grade3;
    }

    set attendance(value) {
        this.#attendance = this.#validateNumber(value, "نسبة الحضور");
    }

    get attendance() {
        return this.#attendance;
    }

    getAverage() {
        return (this.#grade1 + this.#grade2 + this.#grade3) / 3;
    }
}

const studentsList = [];

const studentNameInput = document.getElementById("studentName");
const grade1Input = document.getElementById("grade1");
const grade2Input = document.getElementById("grade2");
const grade3Input = document.getElementById("grade3");
const attendanceInput = document.getElementById("attendance");

const addStudentBtn = document.getElementById("addStudentBtn");
const mercyBtn = document.getElementById("mercyBtn");

const errorBox = document.getElementById("errorBox");
const studentsListBox = document.getElementById("studentsListBox");
const mercyReportBox = document.getElementById("mercyReportBox");

addStudentBtn.onclick = function () {
    errorBox.textContent = "";

    try {
        const newStudent = new Student(
            studentNameInput.value,
            grade1Input.value,
            grade2Input.value,
            grade3Input.value,
            attendanceInput.value
        );

        studentsList.push(newStudent);

        studentsListBox.innerHTML += `<p class="mb-1">${newStudent.name}</p>`;

        studentNameInput.value = "";
        grade1Input.value = "";
        grade2Input.value = "";
        grade3Input.value = "";
        attendanceInput.value = "";
    } catch (error) {
        errorBox.textContent = error.message;
    }
};

mercyBtn.onclick = function () {
    const strugglingStudents = studentsList.filter(function (student) {
        const avg = student.getAverage();
        return avg >= 40 && avg <= 49;
    });

    const boostedStudents = strugglingStudents.map(function (student) {
        return {
            name: student.name,
            newAvg: student.getAverage() + 5
        };
    });

    const totalBoostedAvg = boostedStudents.reduce(function (sum, item) {
        return sum + item.newAvg;
    }, 0);

    const generalAvgAfterMercy =
        boostedStudents.length > 0
            ? (totalBoostedAvg / boostedStudents.length).toFixed(2)
            : "0.00";

    const namesText =
        boostedStudents.length > 0
            ? boostedStudents.map((item) => `${item.name} (${item.newAvg.toFixed(2)})`).join("، ")
            : "لا يوجد طلاب متعثرون";

    mercyReportBox.innerHTML = `
        <p class="mb-2"><strong>عدد الطلاب المتعثرين:</strong> ${boostedStudents.length}</p>
        <p class="mb-2"><strong>أسماء الطلاب:</strong> ${namesText}</p>
        <p class="mb-0"><strong>المتوسط العام لدرجاتهم بعد التعديل:</strong> ${generalAvgAfterMercy}</p>
    `;
};