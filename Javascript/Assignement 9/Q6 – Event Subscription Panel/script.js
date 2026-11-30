
$(document).ready(function () {

    // Attach events to existing and future topics
    $("#topics").on("click", ".subscribe", function () {

        let topic = $(this).parent();

        topic.attr("data-subscribed", "true");

        $("#message").text(
            "Subscribed to " + topic.find("span").text()
        );

    });

    // Unsubscribe from a topic
    $("#topics").on("click", ".unsubscribe", function () {

        let topic = $(this).parent();

        topic.attr("data-subscribed", "false");

        $("#message").text(
            "Unsubscribed from " + topic.find("span").text()
        );

    });

    // Remove topic and detach its direct event handlers
    $("#topics").on("click", ".remove", function () {

        let topic = $(this).parent();

        topic.find(".subscribe").off("click");

        topic.remove();

        $("#message").text("Topic removed successfully!");

    });

    // Dynamically add a new subscription topic
    $("#add").click(function () {

        let name = $("#newTopic").val().trim();

        if (name === "") {
            alert("Enter a topic name");
            return;
        }

        let newItem = $(`
            <div class="topic">
                <span>${$("<div>").text(name).html()}</span>
                <button class="subscribe">Subscribe</button>
                <button class="unsubscribe">Unsubscribe</button>
                <button class="remove">Remove</button>
            </div>
        `);

        $("#topics").append(newItem);

        $("#newTopic").val("");

        $("#message").text("New topic added successfully!");

    });

});
