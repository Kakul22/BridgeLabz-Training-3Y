let daySelect = document.getElementById("day");

async function loadTimetable() {

    let day = daySelect.value;

    let container = document.getElementById("timetable");

    container.innerHTML = "Loading...";

    try {

        let response = await fetch(
            "http://localhost:3005/timetable?day=" + day
        );

        if (!response.ok) {
            throw new Error("Failed to fetch");
        }

        let classes = await response.json();

        container.innerHTML = "";

        if (classes.length === 0) {

            container.innerHTML = "No classes today.";

            return;
        }

        classes.forEach(function (item) {

            container.innerHTML += `
                <div>
                    <h3>${item.subject}</h3>
                    <p>Faculty: ${item.faculty}</p>
                    <p>Time: ${item.time}</p>
                </div>
                <hr>
            `;

        });

    }

    catch (error) {

        container.innerHTML = "Error loading timetable";

    }

}

// Initial timetable
loadTimetable();

// Load when day changes
daySelect.addEventListener("change", loadTimetable);