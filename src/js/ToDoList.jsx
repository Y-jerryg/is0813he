/**
 * ToDoリストのユーザインタフェース
 */
// CSS定義を使用する場合
/* ここから */
import '../css/ToDoList.css';
/* ここまで */
// reactの関数をimportする．
/* ここから */
import { useState, useEffect, useContext, useRef } from 'react';
/* ここまで */

// ログイン機能を使用する場合
/* ここから */
import { LoginContext } from './Authenticate';

/* ここまで */

// コンポーネントの定義
export const ToDoList = (props) => {
  /* ここから */
  const [taskList, setTaskList] = useState([]);
  const [taskInput, setTaskInput] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const deadlineInputRef = useRef(null);
  const priorityInputRef = useRef(null);
  const user = useContext(LoginContext);
  const authHeader = user ? { 'Authorization': 'Bearer ' + user.token } : {};
  const today = new Date();
  const year = today.getFullYear();
  const month = today.getMonth() + 1;
  const day = today.getDate();
  const todayStr = `${year.toString()}-${month.toString().padStart(2, '0')}-${day.toString().padStart(2, '0')}`;
  const handleTaskInput = (event) => {
    setTaskInput(event.target.value);
  };
  const getTaskList = async () => {
    try {
      setErrorMessage('');
      const response = await fetch(props.url, {
        method: 'GET',
        headers: authHeader
      });
      if (!response.ok) {
        throw new Error(`${response.status} ${response.statusText}`);
      }
      const data = await response.json();
      setTaskList(data);
    } catch (error) {
      setErrorMessage(error.message);
      throw error;
    }
  };
  const addTask = async () => {
    const task = { description: taskInput, completed: false };
    const deadline = deadlineInputRef.current.value;
    const priority = priorityInputRef.current.value;
    try {
      setErrorMessage('');
      const response = await fetch(props.url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...authHeader
        },
        body: JSON.stringify({
          description: taskInput,
          completed: false,
          ...(deadline ? { deadline } : {}),
          ...{ priority }
        })
      });
      if (!response.ok) {
        throw new Error(`${response.status} ${response.statusText}`);
      }
      setTaskInput('');
      deadlineInputRef.current.value = '';
      priorityInputRef.current.value = '0';
      getTaskList();
    } catch (error) {
      setErrorMessage(error.message);
      throw error;
    }
  };
  const updateTask = async (task, delta) => {
    const updatedTask = { ...task, ...delta };
    try {
      setErrorMessage('');
      const response = await fetch(props.url + '/' + task._id, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          ...authHeader
        },
        body: JSON.stringify(updatedTask)
      });
      if (!response.ok) {
        throw new Error(`${response.status} ${response.statusText}`);
      }
      getTaskList();
    } catch (error) {
      setErrorMessage(error.message);
      throw error;
    }
  };
  const deleteTask = async (task) => {
    try {
      setErrorMessage('');
      const response = await fetch(props.url + '/' + task._id, {
        method: 'DELETE',
        headers: authHeader
      });
      if (!response.ok) {
        throw new Error(`${response.status} ${response.statusText}`);
      }
      getTaskList();
    } catch (error) {
      setErrorMessage(error.message);
      throw error;
    }
  }
  const isTaskOverdue = (task) => (!task.completed && task.deadline && (task.deadline < todayStr))
  useEffect(() => {
    getTaskList();
  }, []);
  useEffect(() => {
    setTaskList([]);

    if (user) {
      getTaskList();
    }
  }, [user]);
  /* ここまで */

  return (
    // 必要に応じてCSSクラスは変更する．
    <div className="todo-list">
      <div className="todo-list-head">ToDoリスト [{props.url}]
        <button onClick={getTaskList}>リスト更新</button>
      </div>
      {/* ここから */}
      {taskList.length === 0 ? null : (
        <div className="todo-list-task-list">
          {taskList.map((task) => (
            <div key={task._id}
              className={"todo-list-task" + (task.completed ? " todo-list-completed" : "") + (isTaskOverdue(task) ? " todo-list-overdue" : "")} >
              <input type="checkbox" checked={task.completed}
                onChange={(e) => updateTask(task, { completed: e.target.checked })}
              />
              <span className="todo-list-description">{task.description}</span>
              {/* 優先度の表示*/}
              <select value={task.priority || '0'} disabled={true}>
                <option value="3">★★★</option>
                <option value="2">★★☆</option>
                <option value="1">★☆☆</option>
                <option value="0">☆☆☆</option>
              </select>
              {/* 締切の表示*/}
              <input className="todo-list-deadline"
                type="date" value={task.deadline}
                onChange={(e) => updateTask(task, {
                  deadline: e.target.value
                })} />
              <span className="todo-list-username">【{task.username}】</span>
              <button type="button" onClick={() => deleteTask(task)}>削除</button>
            </div>
          ))}
        </div>
      )}

      <div className="todo-list-task-input">
        <input type="text" onChange={handleTaskInput} placeholder="タスク" value={taskInput} />
        <select defaultValue="0" ref={priorityInputRef}>
          <option value="3">★★★</option>
          <option value="2">★★☆</option>
          <option value="1">★☆☆</option>
          <option value="0">☆☆☆</option>
        </select>
        <input type="date" ref={deadlineInputRef} defaultValue="" />
        <button type="button" onClick={addTask}>追加</button>
      </div>

      {errorMessage === '' ? null : (
        <div className="error-message" onClick={() => setErrorMessage('')}>
          {errorMessage}
        </div>
      )}
      {/* ここまで */}
    </div >
  );
}
