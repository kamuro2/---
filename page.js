"use client";

import { useState, useEffect } from "react";
import AddTaskForm from "@/components/AddTaskForm";
import Filter from "@/components/Filter";
import TaskList from "@/components/TaskList";
import styles from "./page.module.css";

const STORAGE_KEY = "tasks";

export default function Home() {
  const [tasks, setTasks] = useState([]);
  const [loaded, setLoaded] = useState(false);
  const [filter, setFilter] = useState({ showDone: true, showUndone: true });

  // Загрузка из localStorage после первого рендера (на сервере его нет)
  useEffect(() => {
    try {
      setTasks(JSON.parse(localStorage.getItem(STORAGE_KEY)) || []);
    } catch {}
    setLoaded(true);
  }, []);

  // Сохранение при каждом изменении списка
  useEffect(() => {
    if (loaded) localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks, loaded]);

  const addTask = (title) =>
    setTasks([...tasks, { id: Date.now(), title, completed: false }]);
  const deleteTask = (id) => setTasks(tasks.filter((t) => t.id !== id));
  const toggleTask = (id) =>
    setTasks(tasks.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)));
  const editTask = (id, title) =>
    setTasks(tasks.map((t) => (t.id === id ? { ...t, title } : t)));

  const visibleTasks = tasks.filter((t) =>
    t.completed ? filter.showDone : filter.showUndone
  );

  return (
    <div className={styles.app}>
      <h1>Список задач</h1>
      <AddTaskForm onAdd={addTask} />
      <Filter {...filter} onChange={setFilter} />
      {loaded && (
        <TaskList
          tasks={visibleTasks}
          onToggle={toggleTask}
          onDelete={deleteTask}
          onEdit={editTask}
        />
      )}
    </div>
  );
}
