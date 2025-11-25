$(document).ready(function () {

    const $input = $("#task-input");
    const $taskList = $("#task-list");

    /* ==========================================================
       ADICIONAR TAREFA
       ========================================================== */
    $("#task-form").on("submit", function (event) {
        event.preventDefault();

        const text = $input.val().trim();

        if (!text) return;

        const $item = $("<li></li>").text(text);

        $taskList.append($item);

        resetInput();
    });


    /* ==========================================================
       MARCAR COMO CONCLUÍDA
       ========================================================== */
    $taskList.on("click", "li", function () {
        $(this).toggleClass("completed");
    });


    /* ==========================================================
       BOTÃO CANCELAR (retrátil)
       ========================================================== */
    $("#btn-cancel").on("click", function () {
        resetInput();
    });


    /* ==========================================================
       FUNÇÃO PADRÃO PARA LIMPAR
       ========================================================== */
    function resetInput() {
        $input.val("").blur();
    }
});
