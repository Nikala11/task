let tasks = [];

function addTask() {
  const nameInput = document.getElementById("taskName");
  const timeInput = document.getElementById("taskTime");

  const name = nameInput.value.trim();
  const time = parseInt(timeInput.value);

  if (!name || time < 0) return;

  const task = {
    id: Date.now(),
    name,
    timeLeft: time,
    status: "pending",
    interval: null
  };
  console.log(Date.now());

  task.interval = setInterval(() => {
    if (task.status === "pending") {
      if (task.timeLeft > 0) {
        task.timeLeft--;
      }
      if (task.timeLeft <= 0) { task.status = "overdue"; clearInterval(task.interval); }
      render();
    }
  }, 1000);

  tasks.unshift(task);
  render();

  nameInput.value = "";
  timeInput.value = "";
  nameInput.focus();
}

function completeTask(id) {
  const task = tasks.find(t => t.id === id);
  if (!task) return;

  task.status = "completed";
  clearInterval(task.interval);
  render();
}

function render() {
  const container = document.getElementById("tasks");
  container.innerHTML = "";

  let pending = 0;
  let completed = 0;
  let overdue = 0;

  tasks.forEach(task => {
    const div = document.createElement("div");
    div.className = "task " + task.status;

    if (task.status === "pending") pending++;
    if (task.status === "completed") completed++;
    if (task.status === "overdue") overdue++;

    div.innerHTML = `
      <b>${task.name}</b><br>
      დარჩენილი დრო: ${task.timeLeft}s<br>
      სტატუსი: ${task.status}<br>
      <button onclick="completeTask(${task.id})">დასრულება</button>
    `;

    container.appendChild(div);
  });

  document.getElementById("summary").innerText =
    "მოლოდინი: " + pending +
    " | დასრულებული: " + completed +
    " | ვადაგადაცილებული: " + overdue;
}
