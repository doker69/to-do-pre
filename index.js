const initialTasks = [
  "Сделать проектную работу",
  "Полить цветы",
  "Пройти туториал по Реакту",
  "Сделать фронт для своего проекта",
  "Прогуляться по улице в солнечный день",
  "Помыть посуду",
];

const storageKey = "to-do-tasks";
const listElement = document.querySelector(".to-do__list");
const formElement = document.querySelector(".to-do__form");
const inputElement = document.querySelector(".to-do__input");
const itemTemplate = document.querySelector("#to-do__item-template");
const itemElement = itemTemplate.content.querySelector(".to-do__item");

function loadTasks() {
  const savedTasks = localStorage.getItem(storageKey);
  return savedTasks === null ? initialTasks : JSON.parse(savedTasks);
}

function createItem(task) {
  const taskElement = itemElement.cloneNode(true);
  const textElement = taskElement.querySelector(".to-do__item-text");
  const deleteButton = taskElement.querySelector(".to-do__item-button_type_delete");
  const duplicateButton = taskElement.querySelector(".to-do__item-button_type_duplicate");
  const editButton = taskElement.querySelector(".to-do__item-button_type_edit");

  textElement.textContent = task;

  deleteButton.addEventListener("click", () => {
    taskElement.remove();
    saveTasks(getTasksFromDOM());
  });

  duplicateButton.addEventListener("click", () => {
    prependTask(textElement.textContent);
  });

  editButton.addEventListener("click", () => {
    textElement.contentEditable = "true";
    textElement.focus();
  });

  textElement.addEventListener("blur", () => {
    textElement.textContent = textElement.innerText;
    textElement.contentEditable = "false";
    saveTasks(getTasksFromDOM());
  });

  return taskElement;
}

function getTasksFromDOM() {
  const textElements = listElement.querySelectorAll(".to-do__item-text");
  return Array.from(textElements, (textElement) => textElement.textContent);
}

function saveTasks(tasks) {
  localStorage.setItem(storageKey, JSON.stringify(tasks));
}

function prependTask(task) {
  listElement.prepend(createItem(task));
  saveTasks(getTasksFromDOM());
}

function handleFormSubmit(event) {
  event.preventDefault();
  const task = inputElement.value.trim();
  if (task === "") {
    return;
  }

  prependTask(task);
  formElement.reset();
}

formElement.addEventListener("submit", handleFormSubmit);
for (const task of loadTasks()) {
  listElement.append(createItem(task));
}
