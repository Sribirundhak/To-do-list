class TodoApp {
  constructor() {
    this.tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    this.taskInput = document.getElementById("taskInput");
    this.taskList = document.getElementById("taskList");
    this.addBtn = document.getElementById("addBtn");

    this.progressFill = document.getElementById("progressFill");
    this.progressCount = document.getElementById("progressCount");
    this.progressLabel = document.getElementById("progressLabel");

    this.addBtn.addEventListener("click", () => this.addTask());
    this.taskInput.addEventListener("keypress", (e) => {
      if (e.key === "Enter") this.addTask();
    });

    this.render();
  }

  saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(this.tasks));
  }

  addTask() {
    const text = this.taskInput.value.trim();
    if (!text) return;

    this.tasks.push({
      id: Date.now(),
      text,
      completed: false
    });

    this.saveTasks();
    this.taskInput.value = "";
    this.render();
  }

  toggleTask(id) {
    this.tasks = this.tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    );
    this.saveTasks();
    this.render();
  }

  deleteTask(id) {
    this.tasks = this.tasks.filter(task => task.id !== id);
    this.saveTasks();
    this.render();
  }

  editTask(id) {
    const task = this.tasks.find(t => t.id === id);
    const newText = prompt("Edit task:", task.text);

    if (newText && newText.trim()) {
      task.text = newText.trim();
      this.saveTasks();
      this.render();
    }
  }

  render() {
    this.taskList.innerHTML = "";

    this.tasks.forEach(task => {
      const li = document.createElement("li");

      const left = document.createElement("div");
      left.className = "task-left";

      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.checked = task.completed;
      checkbox.addEventListener("change", () => this.toggleTask(task.id));

      const span = document.createElement("span");
      span.textContent = task.text;
      if (task.completed) span.classList.add("completed");

      left.appendChild(checkbox);
      left.appendChild(span);

      const actions = document.createElement("div");
      actions.className = "actions";

      const editBtn = document.createElement("button");
      editBtn.textContent = "Edit";
      editBtn.className = "edit-btn";
      editBtn.onclick = () => this.editTask(task.id);

      const deleteBtn = document.createElement("button");
      deleteBtn.textContent = "Delete";
      deleteBtn.className = "delete-btn";
      deleteBtn.onclick = () => this.deleteTask(task.id);

      actions.appendChild(editBtn);
      actions.appendChild(deleteBtn);

      li.appendChild(left);
      li.appendChild(actions);

      this.taskList.appendChild(li);
    });

    this.updateProgress();
  }

  updateProgress() {
    const total = this.tasks.length;
    const completed = this.tasks.filter(t => t.completed).length;

    this.progressCount.textContent = `${completed}/${total}`;

    const percent = total === 0 ? 0 : (completed / total) * 100;
    this.progressFill.style.width = percent + "%";

    if (percent === 100 && total > 0) {
      this.progressLabel.textContent = "All done!🎉";
    } else if (percent > 50) {
      this.progressLabel.textContent = "Keep it up! 💪";
    } else {
      this.progressLabel.textContent = "Start working...🚀";
    }
  }
}

document.addEventListener("DOMContentLoaded", () => {
  new TodoApp();
});