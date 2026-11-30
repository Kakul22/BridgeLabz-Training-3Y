$(document).ready(function () {

    function loadTasks() {

        let filter = $("#filter").val();

        let url = "http://localhost:3003/tasks";

        if (filter === "completed") {
            url += "?completed=true";
        }
        else if (filter !== "") {
            url += "?priority=" + filter;
        }

        $.ajax({

            url: url,
            method: "GET",

            success: function (tasks) {

                $("#taskList").empty();

                tasks.forEach(function (task) {

                    $("#taskList").append(`
                        <li>
                            ${task.title}
                            (${task.priority})

                            <input type="checkbox"
                                class="complete"
                                data-id="${task.id}"
                                ${task.completed ? "checked" : ""}>
                        </li>
                    `);

                });

            }

        });
    }

    // Load tasks initially
    loadTasks();

    // Reload when filter changes
    $("#filter").change(function () {
        loadTasks();
    });

    // Toggle completed status
    $("#taskList").on("change", ".complete", function () {

        let id = $(this).data("id");

        let completed = $(this).is(":checked");

        $.ajax({

            url: "http://localhost:3003/tasks/" + id,

            method: "PATCH",

            contentType: "application/json",

            data: JSON.stringify({
                completed: completed
            }),

            success: function () {
                loadTasks();
            },

            error: function () {
                alert("Unable to update task");
                loadTasks();
            }

        });

    });

});
