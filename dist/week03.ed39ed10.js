var $1ee9642254c58b36$exports = {};
/*
 * ToDoリストのWeb API(/mock-todo)を呼び出すJavaScriptプログラム
 */ /* ここから */ const $1ee9642254c58b36$var$updateTaskList = async ()=>{
    const response = await fetch("/mock-todo");
    const data = await response.json();
    document.getElementById("task-list");
    if (data.length === 0) document.getElementById("task-list").innerText = "";
    else document.getElementById("task-list").innerText = JSON.stringify(data, null, 2);
};
document.getElementById("get-task-list").addEventListener("click", $1ee9642254c58b36$var$updateTaskList);
document.getElementById("add-task").addEventListener("click", async ()=>{
    // POSTのリクエストを送る
    await fetch("/mock-todo", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            description: document.getElementById("task-input").value,
            completed: false
        })
    });
    document.getElementById("task-input").value = "";
    $1ee9642254c58b36$var$updateTaskList();
});
document.getElementById("delete-all-tasks").addEventListener("click", async ()=>{
    await fetch("/mock-todo", {
        method: "DELETE"
    });
    $1ee9642254c58b36$var$updateTaskList();
});
$1ee9642254c58b36$var$updateTaskList(); /* ここまで */ 


//# sourceMappingURL=week03.ed39ed10.js.map
