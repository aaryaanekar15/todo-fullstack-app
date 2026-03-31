import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Home() {
    const [task, setTask] = useState("");
    const [tasks, setTasks] = useState([]);


    const userId = localStorage.getItem("userId");



    const getTasks = async () => {
        const res = await fetch(`http://localhost:5000/tasks/${userId}`);
        const data = await res.json();
        setTasks(data);
    };

    const addTask = async () => {
        await fetch("http://localhost:5000/add-task", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ userId, task })
        });

        setTask("");
        getTasks();
    };



    useEffect(() => {
    getTasks();
}, []);


    const deleteTask = async (id) => {
        await fetch(`http://localhost:5000/delete-task/${id}`, {
            method: "DELETE"
        });

        getTasks();
    };

    const toggleTask = async (id) => {
        await fetch(`http://localhost:5000/toggle-task/${id}`, {
            method: "PUT"
        });

        getTasks();
    };

    const logout = () => {
        localStorage.removeItem("userId");
        window.location.href = "/";
    };

    return (
        <div className="home-container">
            <h2>My Tasks</h2>
            <hr></hr>
            <input
                type="text"
                placeholder="Enter task"
                value={task}
                onChange={(e) => setTask(e.target.value)}
            />

            <button onClick={addTask}>Add Task</button>

            <ul className="tasks">
                {tasks.map((t) => (
                    <li key={t._id}>
                        <span
                            onClick={() => toggleTask(t._id)}
                            style={{
                                textDecoration: t.completed ? "line-through" : "none",
                                cursor: "pointer"
                            }}
                        >
                            {t.task}
                        </span>

                        <button className="button-del" onClick={() => deleteTask(t._id)}>  del</button>
                    </li>
                ))}
            </ul>
            <hr></hr>
            <button onClick={logout}>logout</button>
        </div>
    );
}

export default Home;