let container = document.getElementById("employees");
let message = document.getElementById("message");

// Fetch employees using XMLHttpRequest
function loadEmployees() {

    let xhr = new XMLHttpRequest();

    xhr.open("GET", "http://localhost:3002/employees", true);

    xhr.onload = function () {

        if (xhr.status === 200) {

            let employees = JSON.parse(xhr.responseText);

            container.innerHTML = "";

            employees.forEach(function (emp) {

                container.innerHTML += `
                    <div id="emp-${emp.id}">
                        ${emp.name}

                        <span id="status-${emp.id}">
                            ${emp.status}
                        </span>

                        <button onclick="toggleStatus(${emp.id}, '${emp.status}')">
                            Toggle
                        </button>
                    </div>
                    <br>
                `;

            });

        }
    };

    xhr.send();
}


// Toggle employee status
function toggleStatus(id, oldStatus) {

    let newStatus = oldStatus === "active" ? "inactive" : "active";

    // Update UI immediately
    document.getElementById("status-" + id).textContent = newStatus;

    let xhr = new XMLHttpRequest();

    xhr.open("PATCH", "http://localhost:3002/employees/" + id, true);

    xhr.setRequestHeader("Content-Type", "application/json");

    xhr.onload = function () {

        if (xhr.status >= 200 && xhr.status < 300) {
            message.textContent = "Status updated successfully";
        } else {
            // Revert UI if request fails
            document.getElementById("status-" + id).textContent = oldStatus;
            message.textContent = "Error updating status";
        }
    };

    xhr.onerror = function () {

        document.getElementById("status-" + id).textContent = oldStatus;

        message.textContent = "Network error";
    };

    xhr.send(JSON.stringify({
        status: newStatus
    }));
}

loadEmployees();