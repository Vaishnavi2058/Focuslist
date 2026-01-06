import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";


const columns = [
  { key: "instagram", title: "Instagram", color: "bg-pink-100" },
  { key: "twitter", title: "Twitter", color: "bg-blue-100" },
  { key: "linkedin", title: "LinkedIn", color: "bg-sky-100" },
  { key: "telegram", title: "Telegram", color: "bg-indigo-100" },
];

function Tasks({ tasks, addTask, updateTask, deleteTask }) {
  const today = new Date().toISOString().slice(0, 10);

  const [view, setView] = useState("Today");
  const [selectedDate, setSelectedDate] = useState(today);

  /* TODO LIST CREATION */
  const [showAddTask, setShowAddTask] = useState(false);
  const [newListName, setNewListName] = useState("");
  const [todoLists, setTodoLists] = useState([]);

  /* STICKY */
  const [stickyText, setStickyText] = useState("");
  const [stickyImage, setStickyImage] = useState(null); 
  const [column, setColumn] = useState("instagram");
  const [stickyDate, setStickyDate] = useState(today);

  /* WORK */
  const [workDesc, setWorkDesc] = useState("");
  const [workDate, setWorkDate] = useState(today);
  const [workPriority, setWorkPriority] = useState("Medium");
  const [workStatus, setWorkStatus] = useState("Todo");

  /* FILTERS */
  const todayTasks = tasks.filter((t) => t.dueDate === today);
  const upcomingTasks = tasks.filter((t) => t.dueDate > selectedDate);
  const stickyTasks = tasks.filter((t) => t.type === "sticky");
  const workTasks = tasks.filter((t) => t.type === "work");

  /* CREATE TODO LIST */
  const handleCreateTodoList = () => {
    if (!newListName.trim()) return;

    setTodoLists((prev) => [
      ...prev,
      { id: Date.now(), name: newListName },
    ]);

    setNewListName("");
    setShowAddTask(false);
    setView("Todo List");
  };

  /* ADD STICKY bg + LOCAL STORAGE) */
  const addSticky = () => {
    if (!stickyText.trim()) return;

    if (stickyImage) {
      const reader = new FileReader();
      reader.onloadend = () => {
        addTask({
          description: stickyText,
          type: "sticky",
          column,
          dueDate: stickyDate,
          image: reader.result, 
        });
      };
      reader.readAsDataURL(stickyImage);
    } else {
      addTask({
        description: stickyText,
        type: "sticky",
        column,
        dueDate: stickyDate,
        image: null,
      });
    }

    setStickyText("");
    setStickyImage(null);
  };

  /* WORK */
  const addWorkTask = () => {
    if (!workDesc.trim()) return;
    addTask({
      description: workDesc,
      dueDate: workDate,
      priority: workPriority,
      status: workStatus,
      type: "work",
    });
    setWorkDesc("");
  };

  /* TASK ACTIONS */
  const TaskActions = ({ task }) => (
    <div className="flex gap-3 text-sm mt-2">
      <button
        onClick={() => {
          const text = prompt("Update task", task.description);
          if (text) updateTask(task.id, { description: text });
        }}
        className="text-blue-600"
      >
        ✏️
      </button>
      <button
        onClick={() => deleteTask(task.id)}
        className="text-red-600"
      >
        ❌
      </button>
    </div>
  );

  /* SIDEBAR */
  const Sidebar = () => (
    <aside className="w-64 bg-white border-r p-4">
      {!showAddTask ? (
        <button
          onClick={() => setShowAddTask(true)}
          className="text-red-600 font-semibold mb-4"
        >
          ➕ Add Task
        </button>
      ) : (
        <div className="mb-4 flex gap-2">
          <input
            autoFocus
            value={newListName}
            onChange={(e) => setNewListName(e.target.value)}
            placeholder="Todo list name"
            className="border px-2 py-1 rounded w-full"
          />
          <button
            onClick={handleCreateTodoList}
            className="bg-red-600 text-white px-3 rounded"
          >
            Create
          </button>
        </div>
      )}

      {[
        { name: "Todo List", icon: "📝" },
        { name: "Today", icon: "📅" },
        { name: "Upcoming", icon: "⏳" },
        { name: "Sticky Wall", icon: "🧱" },
        { name: "Work", icon: "💼" },
      ].map((item) => (
        <div
          key={item.name}
          onClick={() => setView(item.name)}
          className={`flex items-center gap-3 cursor-pointer px-3 py-2 rounded mb-1
            ${view === item.name ? "bg-slate-200 font-semibold" : ""}
          `}
        >
          <span>{item.icon}</span>
          <span>{item.name}</span>
        </div>
      ))}
    </aside>
  );

  return (
    <div className="min-h-screen flex bg-green-100">
      <Sidebar />

      <main className="flex-1 p-8">
        <h1 className="text-3xl font-bold mb-6">{view}</h1>

        {/* TODO LIST */}
        {view === "Todo List" && (
          <>
            {todoLists.length === 0 && (
              <div className="text-gray-500 italic">
                No todo lists yet. Click “Add Task” to create one.
              </div>
            )}
            {todoLists.map((list) => (
              <div key={list.id} className="bg-white p-4 mb-3 rounded shadow">
                {list.name}
              </div>
            ))}
          </>
        )}

        {/* TODAY */}
        {view === "Today" &&
          todayTasks.map((t) => (
            <div key={t.id} className="bg-white p-4 mb-3 rounded shadow">
              {t.description}
              <TaskActions task={t} />
            </div>
          ))}

        {/* UPCOMING */}
        {view === "Upcoming" && (
          <>
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="border px-3 py-2 rounded mb-4"
            />
            {upcomingTasks.map((t) => (
              <div key={t.id} className="bg-white p-4 mb-3 rounded shadow">
                {t.description}
                <TaskActions task={t} />
              </div>
            ))}
          </>
        )}
{/* STICKY WALL */}
{view === "Sticky Wall" && (
  <>
    {/* ADD STICKY (TOP) */}
    <div className="bg-white p-4 rounded-xl shadow mb-6 grid grid-cols-1 md:grid-cols-4 gap-3">
      <input
        value={stickyText}
        onChange={(e) => setStickyText(e.target.value)}
        placeholder="Sticky content..."
        className="border px-3 py-2 rounded"
      />

      <select
        value={column}
        onChange={(e) => setColumn(e.target.value)}
        className="border px-3 py-2 rounded"
      >
        {columns.map((c) => (
          <option key={c.key} value={c.key}>
            {c.title}
          </option>
        ))}
      </select>

      <input
        type="date"
        value={stickyDate}
        onChange={(e) => setStickyDate(e.target.value)}
        className="border px-3 py-2 rounded"
      />

      <button
        onClick={addSticky}
        className="bg-black text-white rounded px-4"
      >
        + Add
      </button>
    </div>

    {/* COLUMNS (BOTTOM) */}
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
      {columns.map((col) => (
        <div key={col.key} className="bg-white p-4 rounded shadow">
          <h2 className="font-semibold mb-3">{col.title}</h2>

          <AnimatePresence>
            {stickyTasks
              .filter((t) => t.column === col.key)
              .map((task) => (
                <motion.div
                  key={task.id}
                  className={`${col.color} p-4 rounded mb-3`}
                >
                  {task.description}
                  <TaskActions task={task} />
                </motion.div>
              ))}
          </AnimatePresence>
        </div>
      ))}
    </div>
  </>
)}

        {/* WORK */}
        {view === "Work" && (
          <>
            <div className="bg-white p-4 rounded-xl shadow mb-6 grid grid-cols-1 md:grid-cols-4 gap-3">
              <input
                placeholder="Task description"
                value={workDesc}
                onChange={(e) => setWorkDesc(e.target.value)}
                className="border px-3 py-2 rounded"
              />
              <input
                type="date"
                value={workDate}
                onChange={(e) => setWorkDate(e.target.value)}
                className="border px-3 py-2 rounded"
              />
              <select
                value={workPriority}
                onChange={(e) => setWorkPriority(e.target.value)}
                className="border px-3 py-2 rounded"
              >
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
              </select>
              <select
                value={workStatus}
                onChange={(e) => setWorkStatus(e.target.value)}
                className="border px-3 py-2 rounded"
              >
                <option>Todo</option>
                <option>In Progress</option>
                <option>Completed</option>
              </select>
              <button
                onClick={addWorkTask}
                className="md:col-span-4 bg-black text-white py-2 rounded"
              >
                + Add Work Task
              </button>
            </div>

            {workTasks.map((t) => (
              <div key={t.id} className="bg-white p-4 mb-3 rounded shadow">
                {t.description}
                <TaskActions task={t} />
              </div>
            ))}
          </>
        )}
      </main>
    </div>
  );
}

export default Tasks;



