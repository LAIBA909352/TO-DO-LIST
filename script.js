$(document).ready(function () {

    // Add Task
    $("#add-btn").on('click', function (){
        var task = $("#task-input").val();

        if (task) {
            $("#task-list").append(
                `<li>
                    <input type="checkbox">'+ task +'
                    <span class="delete">❌</span>
                </li>`
            );

            $("#task-input").val("");
        }
    });

    // Delete Task
    $(document).on("click", ".delete", function () {
        $(this).parent().remove();
    });

    // Toggle Complete
    $(document).on("change", "input[type='checkbox']", function () {
    $(this).parent().toggleClass('completed');
    });

});