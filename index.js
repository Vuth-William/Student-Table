// 1. Data stored as an array of objects
let students = [
  { id: 1, name: "HTML", age: "19", sex: "male" },
  { id: 2, name: "CSS", age: "19", sex: "male"}
];

let editingId = null;

const nameInput = document.getElementById("stu-name");
const ageInput = document.getElementById("a-ge");
const sexInput = document.getElementById("s-ex");
const saveBtn = document.getElementById("save-btn");
const cancelBtn = document.getElementById("cancel-btn");
const tableBody = document.getElementById("table-body");

// 1. Load data from array/object into the table
function loadTable() {
  tableBody.innerHTML = "";

  for (let i = 0; i < students.length; i++) {
    const student = students[i];
    tableBody.innerHTML += `
      <tr>
        <td>${student.name}</td>
        <td>${student.age}</td>
        <td>${student.sex}</td>
        <td>
          <button class="edit-btn" onclick="editStudent(${student.id})">Edit</button>
          <button class="delete-btn" onclick="deleteStudent(${student.id})">Delete</button>
        </td>
      </tr>
    `;
  }
}

// 2. Add a new item to the array and table
function addStudent(name, age, sex) {
  const newStudent = {
    id: Date.now(),
    name: name,
    age: age,
    sex: sex
  };
  students.push(newStudent);
  loadTable();
}

// 3. Edit: load selected row's data into the inputs
function editStudent(id) {
  const student = students.find((item) => item.id === id);
  if (!student) return;

  nameInput.value = student.name;
  ageInput.value = student.age;
  sexInput.value = student.sex;
  editingId = id;

  saveBtn.textContent = "Update Student";
  cancelBtn.style.display = "inline-block";
}

// 4. Update: save edited values back to the array and table
function updateStudent(id, newName, newAge, newSex) {
  const student = students.find((item) => item.id === id);
  if (!student) return;

  student.name = newName;
  student.age = newAge;
  student.sex = newSex;

  resetForm();
  loadTable();
}

// Decides whether to Add or Update when the main button is clicked
function handleSave() {
  const name = nameInput.value.trim();
  const age = ageInput.value.trim();
  const sex = sexInput.value.trim();


  if (!name || !age || !sex) {
    alert("Please enter both Name,Age and Gender.");
    return;
  }

  if (editingId === null) {
    addStudent(name, age, sex);
  } else {
    updateStudent(editingId, name, age, sex);
  }

  nameInput.value = "";
  ageInput.value = "";
  sexInput.value = "";
}

// 5. Delete: remove item from array and table
function deleteStudent(id) {
  students = students.filter((item) => item.id !== id);

  if (editingId === id) {
    resetForm();
  }

  loadTable();
}

// Reset form back to Add mode
function resetForm() {
  nameInput.value = "";
  ageInput.value = "";
  sexInput.value = "";
  editingId = null;
  saveBtn.textContent = "Add Student";
  cancelBtn.style.display = "none";
}

// Initial load when the page opens
loadTable();
