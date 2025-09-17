import React, { useState, useEffect }from "react";
function TodoApp() {
    const [task, setTask] = useState("");
    const[list, setList] = useState([]);
    const [filter, setFilter] = useState("All");

    useEffect(() => {

        const saved =
        JSON.parse(localStorage.getItem("todos")) || [];
        setList(saved); 
    }, []);

    useEffect(() => {
        localStorage.setItem("todos", JSON.stringify(list));
    }, [list]);

    const addTask = () => {
        if (!task.trim()) return;
        setList([...list, { id:Date.now(), text: task, done:false }]);
        setTask("");
    };

    const toggle = (id) => {
        setList(list.map((t) => t.id === id ? {...t, done: !t.done } : t));
    };

    const del = (id) => {
        setList(list.filter((t) => t.id !==id));
    };

    const show = list.filter((t) =>
        filter === "Completed" ? !t.done : 
        filter === "Pending" ? !t.done : true
    );

    return (
        <div style={{ maxWidth: 400, margin: "auto" }}>
            <h2> To-Do App</h2>
            <input
            value={task}
            onChange={(e) =>
                setTask(e.target.value)}
                placeholder="Add new task"/>
                <button onClick={addTask}>Add</button>

                <div style={{ marginTop: "10px 0" }}>
                    <button onClick={() =>
              setFilter("All")}>All</button>
              <button onClick={() =>
                setFilter("Completed")}>Completed</button>
                <button onClick={() =>
                    setFilter("Pending")}>Pending</button>    
                </div>
            
            <ul>
                {show.map((t) => (
                <li key={t.id}>
                    <input
                    type="checkbox"
                    checked={t.done}
                    onChange={() => toggle(t.id)}
                      />
                      <span 
                      style={{ textDecoration: t.done ? "line-through" : "none" }}>
                        {t.text}
                        </span>
                        <button on onClick={() => del(t.id)}></button>
                </li>
                    ))}
            </ul>
        </div>
    );   
}

export default TodoApp;