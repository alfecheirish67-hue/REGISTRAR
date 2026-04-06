let queue = localStorage.getItem("queue") || 0;
let current = localStorage.getItem("current") || 0;

document.getElementById("adminQueue").innerHTML = "Q-" + current;

function getQueue(){
    // Increment queue
    queue++;
    
    // Save updated queue to localStorage
    localStorage.setItem("queue", queue);

    // Get form values
    let name = document.getElementById("name").value;
    let course = document.getElementById("course").value;

    // Format queue number as 3 digits, e.g., 001
    let formattedQueue = "Q-" + queue.toString().padStart(3, '0');

    // Get students array from localStorage
    let students = JSON.parse(localStorage.getItem("students")) || [];

    // Add new student
    students.push({
        name: name,
        course: course,
        queue: formattedQueue,
        status: "Waiting"
    });

    // Save updated students array
    localStorage.setItem("students", JSON.stringify(students));

    // Update the displayed queue number
    document.getElementById("queueNumber").innerHTML = formattedQueue;

    // Refresh table
    displayStudents();
}

function nextQueue(){

current++;

localStorage.setItem("current", current);

document.getElementById("adminQueue").innerHTML = "Q-" + current;

displayStudents();

}

function displayStudents() {
    let students = JSON.parse(localStorage.getItem("students")) || [];
    let table = document.getElementById("tableBody");
    if (!table) return;
    table.innerHTML = "";

    students.forEach(function(student) {
        let row = `
        <tr>
            <td>${student.name}</td>
            <td>${student.course}</td>
            <td>${student.queue}</td>
            <td><span class="status waiting">${student.status}</span></td>
        </tr>
        `;
        table.innerHTML += row;
    });
}

