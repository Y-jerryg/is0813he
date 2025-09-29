var $1ee9642254c58b36$exports = {};
/*
 * ToDoリストのWeb API(/mock-todo)を呼び出すJavaScriptプログラム
 */ /* ここから */ const $1ee9642254c58b36$var$updateTaskList = async ()=>{
    const response = await fetch("/mock-todo");
    const data = await response.json();
    document.getElementById("task-list").innerText = JSON.stringify(data, null, 2);
};
document.getElementById("get-task-list").addEventListener("click", $1ee9642254c58b36$var$updateTaskList);
document.getElementById("add-task").addEventListener("click", async ()=>{
    const input = document.getElementById("task-input").value.trim();
    if (!input) return; // 空文字は無視する
    await fetch("/mock-todo", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            description: input,
            completed: false
        })
    });
    document.getElementById("task-input").value = ""; // 入力欄をクリア
    $1ee9642254c58b36$var$updateTaskList(); // タスク一覧を再読み込み
});
document.getElementById("delete-all-tasks").addEventListener("click", async ()=>{
    await fetch("/mock-todo", {
        method: "DELETE"
    });
    $1ee9642254c58b36$var$updateTaskList(); // タスク一覧を再読み込み
});
$1ee9642254c58b36$var$updateTaskList(); /* ここまで */ 


//# sourceMappingURL=week03.8ed50785.js.map
