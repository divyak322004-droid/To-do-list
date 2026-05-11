function addTask() {
  let input = document.getElementById("taskInput");
  let text = input.value.trim();

  if (text === "") return;

  let li = document.createElement("li");

  let left = document.createElement("div");
  left.className = "task-left";

  let circle = document.createElement("div");
  circle.className = "circle";

  let span = document.createElement("span");
  span.textContent = text;

  circle.onclick = () => {
    circle.classList.toggle("checked");
    span.classList.toggle("completed");
  };

  let del = document.createElement("span");
  del.textContent = "×";
  del.className = "delete";

  del.onclick = () => li.remove();

  left.appendChild(circle);
  left.appendChild(span);

  li.appendChild(left);
  li.appendChild(del);

  document.getElementById("list").appendChild(li);

  input.value = "";
}