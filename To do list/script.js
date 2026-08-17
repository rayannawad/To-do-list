const input = document.getElementById("taskInput");
const addButton = document.getElementById("addButton");
const taskList = document.getElementById("taskList");

addButton.onclick = function () {
  const task = input.value.trim();

  if (task === "") {
    alert("Please enter a task.");
    return;
  }

  const li = document.createElement("li");
  li.textContent = task;

  li.onclick = function () {
    li.classList.toggle("done");
  };

  taskList.appendChild(li);
  input.value = "";
};
