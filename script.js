let table = document.getElementById("taskTable");
let addBtn = document.getElementById("addBtn");
let clearBtn = document.getElementById("clearBtn");

addBtn.addEventListener("click", addTask);
clearBtn.addEventListener("click", clearAll);

function addTask() {
  let taskVal = document.getElementById("taskInput").value.trim();
  let dateVal = document.getElementById("dateInput").value;

  if (taskVal === "") return;

  if (table.querySelector(".emptyRow")) {
    table.innerHTML = "";
  }

  let tr = document.createElement("tr");
  tr.innerHTML = `
    <td>${taskVal}</td>
    <td>${dateVal || "-"}</td>
    <td class="status">Pending</td>
    <td>
      <button onclick="doneTask(this)">Done</button>
      <button onclick="delTask(this)">Delete</button>
    </td>
  `;
  table.appendChild(tr);

  document.getElementById("taskInput").value = "";
  document.getElementById("dateInput").value = "";
}

function delTask(btn) {
  btn.closest("tr").remove();
  if (table.children.length === 0) {
    table.innerHTML = `<tr><td colspan="4" class="emptyRow">No tasks yet</td></tr>`;
  }
}

function clearAll() {
  table.innerHTML = `<tr><td colspan="4" class="emptyRow">No tasks yet</td></tr>`;
}

function doneTask(btn) {
  let row = btn.closest("tr");
  row.querySelector(".status").innerText = "Completed";
  btn.remove();
}
