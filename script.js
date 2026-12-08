
// Dark Mode Function
const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function() {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        themeBtn.textContent = "☀️";
    } else {
        themeBtn.textContent = "🌙";
    }
});

// Contact Form Function
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value;

    document.getElementById("response").textContent =
        "Thank you, " + name + "! Your message was received.";

    contactForm.reset();
});

// Library Book Search

function searchBook() {

    const book = document
        .getElementById("bookSearch")
        .value.trim();

    const books = [
        "Python Programming",
        "Java Programming",
        "HTML and CSS",
        "Data Structures",
        "Computer Networks"
    ];

    const result = document.getElementById("bookResult");

    if (book === "") {
        result.textContent = "Please enter a book name.";
    }
    else if (books.some(b => b.toLowerCase() === book.toLowerCase())) {
        result.textContent = "✅ " + book + " is available!";
    }
    else {
        result.textContent = "❌ Book not found in our library.";
    }
}

function searchBook() {

    const book = document
        .getElementById("bookSearch")
        .value.trim();

    const books = [
        "Python Programming",
        "Java Programming",
        "HTML and CSS",
        "Data Structures",
        "Computer Networks"
    ];

    const result = document.getElementById("bookResult");

    if (book === "") {
        result.textContent = "Please enter a book name.";
    }
    else if (books.some(b =>
        b.toLowerCase() === book.toLowerCase()
    )) {
        result.textContent = "✅ " + book + " is available!";
    }
    else {
        result.textContent = "❌ Book not found!";
    }
}

function searchBook() {
    const book = document.getElementById("bookSearch").value.trim();

    const books = [
        "Python Programming",
        "Java Programming",
        "HTML and CSS",
        "Data Structures",
        "Computer Networks"
    ];

    const result = document.getElementById("bookResult");

    if (book === "") {
        result.textContent = "Please enter a book name.";
    }
    else if (books.some(b => b.toLowerCase() === book.toLowerCase())) {
        result.textContent = "✅ " + book + " is available!";
    }
    else {
        result.textContent = "❌ Book not found!";
    }
}
function addBook() {
    const bookName = document.getElementById("newBook").value.trim();
    const bookList = document.getElementById("bookList");

    if (bookName === "") {
        alert("Please enter a book name!");
        return;
    }

    const li = document.createElement("li");
    li.textContent = "📖 " + bookName;

    bookList.appendChild(li);

    document.getElementById("newBook").value = "";
}


function deleteBook() {
    let bookName = prompt("Enter book name to delete:");

    if (bookName === null || bookName.trim() === "") {
        return;
    }

    let books = document.getElementById("bookList");
    let bookItems = books.getElementsByTagName("li");
    let found = false;

    for (let i = 0; i < bookItems.length; i++) {
        let listedBook = bookItems[i].textContent
            .replace("📖", "")
            .trim()
            .toLowerCase();

        if (listedBook === bookName.trim().toLowerCase()) {
            bookItems[i].remove();
            found = true;
            alert("Book deleted successfully!");
            break;
        }
    }

    if (!found) {
        alert("Book not found!");
    }
}

function addStudent() {
    
function addStudent() {
    let name = document.getElementById("studentName").value.trim();
    let id = document.getElementById("studentId").value.trim();

    if (name === "" || id === "") {
        alert("Please enter student name and ID!");
        return;
    }

    let studentList = document.getElementById("studentList");
    let students = studentList.getElementsByTagName("li");

    // Check duplicate ID
    for (let student of students) {
        if (student.dataset.studentId === id) {
            alert("Student ID already exists!");
            return;
        }
    }

    let li = document.createElement("li");
    li.dataset.studentId = id;
    li.textContent = "Name: " + name + " | ID: " + id;

    studentList.appendChild(li);

    document.getElementById("studentName").value = "";
    document.getElementById("studentId").value = "";

    alert("Student added successfully!");
}

function searchStudent() {
    let id = document.getElementById("searchStudent").value.trim();
    let students = document.getElementById("studentList").getElementsByTagName("li");
    let result = document.getElementById("studentResult");

    if (id === "") {
        result.textContent = "Please enter Student ID!";
        return;
    }

    let found = false;

    for (let student of students) {
        if (student.dataset.studentId === id) {
            result.textContent = "Student Found: " + student.textContent;
            found = true;
            break;
        }
    }

    if (!found) {
        result.textContent = "Student not found!";
    }
}

    let name = document.getElementById("studentName").value;
    let id = document.getElementById("studentId").value;

    if (name === "" || id === "") {
        alert("Please enter student name and ID!");
        return;
    }

    let studentList = document.getElementById("studentList");

    let li = document.createElement("li");
    li.textContent = "Name: " + name + " | ID: " + id;

    studentList.appendChild(li);

    document.getElementById("studentName").value = "";
    document.getElementById("studentId").value = "";

    alert("Student added successfully!");
}

function searchStudent() {
    let id = document.getElementById("searchStudent").value;
    let students = document.getElementById("studentList").getElementsByTagName("li");
    let result = document.getElementById("studentResult");

    let found = false;

    for (let student of students) {
        if (student.textContent.includes("ID: " + id)) {
            result.innerHTML = "Student Found: " + student.textContent;
            found = true;
            break;
        }
    }

    if (!found) {
        result.innerHTML = "Student not found!";
    }
}

function deleteStudent() {
    let id = document.getElementById("deleteStudentId").value;
    let students = document.getElementById("studentList").getElementsByTagName("li");
    let result = document.getElementById("deleteStudentResult");

    let found = false;

    for (let student of students) {
        if (student.textContent.includes("ID: " + id)) {
            student.remove();
            result.innerHTML = "Student deleted successfully!";
            found = true;
            break;
        }
    }

    if (!found) {
        result.innerHTML = "Student not found!";
    }
}
