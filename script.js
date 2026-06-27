const title = document.getElementById("title");
const addTask = document.getElementById("add-task");
const taskDate = document.getElementById("date");
const addBtn = document.getElementById("add-task-btn");
const taskContainer = document.getElementById("task-container");
const itemBtnContainer = document.getElementById("item-container");
const aside = document.querySelector("aside")

const getTask = () => {
  return JSON.parse(localStorage.getItem("task")) || [];
};

function renderTask() {
  const taskObj = {
    id: crypto.randomUUID(),
    title: title.value,
    task: addTask.value,
    date: taskDate.value,
  };
  if (!taskObj.title || !taskObj.task || !taskObj.date) return;
  const tasks = getTask();
  tasks.push(taskObj);
  localStorage.setItem("task", JSON.stringify(tasks));
}

function displayTask() {
  const tasks = getTask();
  const display = tasks
    .map((item) => {
      return `
        <div class="tasks" data-id="${item.id}">
        <div class="content">
        <h3>${item.title}</h3>
        <p>${item.task}</p>
        <p>${item.date}</p>
        </div>
        <div class="btn">
        <button class="edit"><i class="fa-solid fa-pen-to-square"></i></button>
        <button class="delete"><i class="fa-solid fa-trash-can"></i></button>
        </div>
        </div>
        `;
    })
    .join("");
  taskContainer.innerHTML = display;
}

const reset = () => {
  title.value = "";
  addTask.value = "";
  taskDate.value = "";
};

const deleteFunction = (id) => {
  const task = getTask();
  const removeItem = task.filter((item) => item.id !== id);
  localStorage.setItem("task", JSON.stringify(removeItem));
};
let editId = null;
const editFunction = (id) => {
  const task = getTask();
  const editItem = task.find((item) => item.id === id); // ✅ finds exact task

  title.value = editItem.title;
  addTask.value = editItem.task;
  taskDate.value = editItem.date;
  editId = id;
};

taskContainer.addEventListener("click", (e) => {
  // uses when button contains icon
  if (e.target.closest(".delete")) {
    const id = e.target.closest(".tasks").dataset.id;
    deleteFunction(id);
    displayTask();
  }
  if (e.target.closest(".edit")) {
    const id = e.target.closest(".tasks").dataset.id;
    editFunction(id);
  }
});

addBtn.addEventListener("click", () => {
  const task = getTask();

  if (editId) {
    const validId = task.map((item) => {
      if (item.id === editId) {
        item.title = title.value;
        item.task = addTask.value;
        item.date = taskDate.value;
      }
      return item;
    });
    editId = null;
    reset();
    localStorage.setItem("task", JSON.stringify(validId));
    displayTask();
  } else {
    editId = null;
    renderTask();
    reset();
     displayTask();
  }
});

displayTask();

// -----------------------------------------------------
// Note Section
// -----------------------------------------------------

const noteTitle = document.getElementById("note-title");
const textarea = document.getElementById("textarea");
const noteBtn = document.getElementById("add-note-btn");
const noteCon = document.getElementById("notes-container");

const getNote = () => {
  return JSON.parse(localStorage.getItem("notes")) || [];
};

const renderNote = () => {
  const noteObj = {
    id: crypto.randomUUID(),
    title: noteTitle.value,
    note: textarea.value,
  };
  if (!noteObj.title || !noteObj.note) return;

  const notes = getNote();
  notes.push(noteObj);
  localStorage.setItem("notes", JSON.stringify(notes));
};

const displayNote = () => {
  const notes = getNote();
  const displayHtml = notes
    .map((item) => {
      return `
        <div class="note" data-id = "${item.id}">
        <div class="content">
        <h3>${item.title}</h3>
        <p>${item.note}</p>
        </div>
        <div class = "btn">
       <button class="editNote"><i class="fa-solid fa-pen-to-square"></i></button>
        <button class="deleteNote"><i class="fa-solid fa-trash-can"></i></button>
        </div>
        </div>
        `;
    })
    .join("");
  noteCon.innerHTML = displayHtml;
};

const resetNote = () => {
  noteTitle.value = "";
  textarea.value = "";
};

const deleteNote = (id) => {
  const notes = getNote();
  const valid = notes.filter((item) => item.id !== id);
  localStorage.setItem("notes", JSON.stringify(valid));
  console.log(valid);
};

let edit = null;
const editNote = (id) => {
  const notes = getNote();
  const findNote = notes.find((item) => item.id === id);
  noteTitle.value = findNote.title;
  textarea.value = findNote.note;
  edit = id;
};

noteCon.addEventListener("click", (e) => {
  if (e.target.closest(".deleteNote")) {
    const id = e.target.closest(".note").dataset.id;
    deleteNote(id);
    displayNote();
  }
  if (e.target.closest(".editNote")) {
    const id = e.target.closest(".note").dataset.id;
    editNote(id);
  }
});

noteBtn.addEventListener("click", () => {
  const notes = getNote();
  if (edit) {
    const createEdit = notes.map((item) => {
      if (item.id === edit) {
        item.title = noteTitle.value;
        item.note = textarea.value;
      }
      return item;
    });
    edit = null;
    resetNote();
    localStorage.setItem("notes", JSON.stringify(createEdit));
    displayNote();
  } else {
    edit = null;
    renderNote();
    resetNote();
    displayNote();
  }
});

displayNote();

// -----------------------------------------------------
// Bookmark Section
// -----------------------------------------------------

const bookTitle = document.getElementById("book-title");
const bookUrl = document.getElementById("url");
const bookContainer = document.getElementById("bookmark-container");
const addBookmarkBtn = document.getElementById("add-bookmark-btn");

const getBookmark = () => {
  return JSON.parse(localStorage.getItem("bookmark")) || [];
};

const renderBookmark = () => {
  const bookMark = {
    id: crypto.randomUUID(),
    title: bookTitle.value,
    url: bookUrl.value,
  };
  if (
    (!bookMark.url.startsWith("https://") &&
      !bookMark.url.startsWith("http://")) ||
    !bookMark.title
  )
    return;

  const books = getBookmark();
  const urlSet = new Set(books.map((item) => item.url));
  if (urlSet.has(bookMark.url)) {
    alert("Bookmark already exists!");
    return;
  }
  books.push(bookMark);
  localStorage.setItem("bookmark", JSON.stringify(books));
};

const displayBookmark = () => {
  const books = getBookmark();
  const bookString = books
    .map((item) => {
      return `
    <div class="book" data-id="${item.id}">
    <div class="content">
    <h3>${item.title}</h3>
    <a href="${item.url}" target="_blank">${item.url}</a>
    </div>
      <div class="note-btn">
       <button class="editBook"><i class="fa-solid fa-pen-to-square"></i></button>
        <button class="deleteBook"><i class="fa-solid fa-trash-can"></i></button>
        </div>
    </div>
    `;
    })
    .join("");

  bookContainer.innerHTML = bookString;
};

const resetBook = () => {
  bookTitle.value = "";
  bookUrl.value = "";
};

const deleteBook = (id) => {
  const books = getBookmark();
  const bookLink = books.filter((item) => item.id !== id);
  localStorage.setItem("bookmark", JSON.stringify(bookLink));
};
let noteEdit = null;
const editBook = (id) => {
  const books = getBookmark();
  const bookLink = books.find((item) => item.id === id);
  bookTitle.value = bookLink.title;
  bookUrl.value = bookLink.url;
  noteEdit = id;
};

bookContainer.addEventListener("click", (e) => {
  if (e.target.closest(".deleteBook")) {
    const id = e.target.closest(".book").dataset.id;
    deleteBook(id);
    displayBookmark();
  }
  if (e.target.closest(".editBook")) {
    const id = e.target.closest(".book").dataset.id;
    editBook(id);
    displayBookmark();
  }
});

addBookmarkBtn.addEventListener("click", () => {
  const books = getBookmark();
  if (noteEdit) {
    const isEdit = books.map((item) => {
      if (item.id === noteEdit) {
        item.title = bookTitle.value;
        item.url = bookUrl.value;
      }
      return item;
    });
    noteEdit = null;
    resetBook();
    localStorage.setItem("bookmark", JSON.stringify(isEdit));
    displayBookmark();
  } else {
    noteEdit = null;
    renderBookmark();
    resetBook();
    displayBookmark();
  }
});
displayBookmark();

// -----------------------------------------------------
// Progress Section
// -----------------------------------------------------

const progressTopic = document.getElementById("topic");
const completedStep = document.getElementById("completed");
const totalStep = document.getElementById("total-step");
const progressBtn = document.getElementById("add-progress");
const progressCon = document.getElementById("progress-container");

const getProgress = () => {
  return JSON.parse(localStorage.getItem("progress")) || [];
};

const renderProgress = () => {
  const progressObj = {
    id: crypto.randomUUID(),
    topic: progressTopic.value,
     completed: Number(completedStep.value), 
  total: Number(totalStep.value),
  };
  const progress = getProgress();
  if (
    !progressObj.topic ||
    !progressObj.completed ||
    progressObj.completed > progressObj.total ||
    !progressObj.total
  )
    return;
  progress.push(progressObj);
  localStorage.setItem("progress", JSON.stringify(progress));
};
const displayProgress = () => {
  const progress = getProgress();
  const progressString = progress
    .map((item) => {
      const percentage = (item.completed / item.total) * 100;
      return `
    <div class="learning" data-id = ${item.id}>
    <h3>${item.topic}</h3>
    <div class="update">
    <p>Completed Steps: ${item.completed}</p>
    <div class="update-btn">
       <button class="minus"><i class="fa-solid fa-minus"></i></button>
        <button class="plus"><i class="fa-solid fa-plus"></i></button>
        <button class="delete-progress"><i class="fa-solid fa-trash-can"></i></button>
    </div>
    </div>
    <p>Total Steps: ${item.total}</p>
    <progress value="${percentage}" max="100"></progress>
  <p class="distance">Progress: ${item.completed} / ${item.total}</p>
    </div>
    `;
    })
    .join("");

  progressCon.innerHTML = progressString;
};
const resetProgress = () => {
  progressTopic.value = "";
  completedStep.value = "";
  totalStep.value = "";
};
const minus = (id) => {
  const progress = getProgress();
  const decrement = progress.map((item) => {
    if (item.id === id) {
      item.completed = Math.max(0, item.completed - 1); // won't go below 0
    }
    return item;
  });
  localStorage.setItem("progress", JSON.stringify(decrement));
};
const plus = (id) => {
  const progress = getProgress();
  const increment = progress.map((item) => {
    if (item.id === id) {
      item.completed = Math.min(item.total, Number(item.completed) + 1); //won't go below 0
    }
    return item;
  });
  localStorage.setItem("progress", JSON.stringify(increment));
};

const deleteProgress = (id) => {
  const progress = getProgress();
  const remove = progress.filter((item) => item.id !== id);
  localStorage.setItem("progress", JSON.stringify(remove));
};

progressCon.addEventListener("click", (e) => {
  if (e.target.closest(".minus")) {
    const id = e.target.closest(".learning").dataset.id;
    minus(id);
    displayProgress();
  }
  if (e.target.closest(".plus")) {
    const id = e.target.closest(".learning").dataset.id;
    plus(id);
    displayProgress();
  }
  if (e.target.closest(".delete-progress")) {
    const id = e.target.closest(".learning").dataset.id;
    deleteProgress(id);
    displayProgress();
  }
});
progressBtn.addEventListener("click", () => {
  renderProgress();
  resetProgress();
   displayProgress() 
});
displayProgress();

// -----------------------------------------------------
// Goal Section
// -----------------------------------------------------

const goalTitle = document.getElementById("goal-title")
const description = document.getElementById("description")
const deadline = document.getElementById("deadline")
const status = document.getElementById("status-badge")
const addGoal = document.getElementById("add-goal")
const goalContainer = document.getElementById("goal-container")

const getGoal = () => {
  return JSON.parse(localStorage.getItem("goal")) || [];
};

const renderGoal = () => {
  const goalObj = {
    id: crypto.randomUUID(),
    title: goalTitle.value,
    description: description.value,
    deadline: deadline.value,
   status: status.value,
  };
  const goal = getGoal();
  if (
    !goalObj.title ||
    !goalObj.description||
    !goalObj.deadline ||
     !goalObj.status
  )return;
 goal.push(goalObj);
  localStorage.setItem("goal", JSON.stringify(goal));
};

const displayGoal = () => {
  const goal = getGoal();
  const goalString = goal
    .map((item) => {
  const badgeColor = 
  item.status === "completed" ? "green" :
  item.status === "in-progress" ? "orange" : "red"
      return `
    <div class="each-goal" data-id="${item.id}">
    <div class="content">
    <h3>${item.title}</h3>
    <p>${item.description}</p>
    <p>${item.deadline}</p>
    <span style="background:${badgeColor}">${item.status}</span>
    <select class="update-status">
      <option value="not-started">Not Started</option>
      <option value="in-progress">In Progress</option>
      <option value="completed">Completed</option>
    </select>
    </div>
    <div class="goal-btn">
    <button class="delete-goal"><i class="fa-solid fa-trash-can"></i></button>
    </div>
    </div>
    `;
    }).join("");

goalContainer.innerHTML = goalString;
};

const resetGoal = () => {
  goalTitle.value = "";
  description.value = "";
  deadline.value = "";
  status.value = "";
};

const deleteGoal = (id) => {
  const goal= getGoal();
  const removeGoal =goal.filter((item) => item.id !== id);
  localStorage.setItem("goal", JSON.stringify(removeGoal));
};

goalContainer.addEventListener("click", (e) => {
  if (e.target.closest(".delete-goal")) {
    const id = e.target.closest(".each-goal").dataset.id;
    deleteGoal(id);
    displayGoal();
}
})

goalContainer.addEventListener("change", (e) => {
    // update status
  if(e.target.classList.contains("update-status")){
  const id = e.target.closest(".each-goal").dataset.id
  const newStatus = e.target.value

  const goal = getGoal() // get full array
  const updated = goal.map(item => {
    if(item.id === id){
      item.status = newStatus // update only status
    }
    return item
  })
    localStorage.setItem("goal", JSON.stringify(updated));
   displayGoal()
}
})
  
addGoal.addEventListener("click", () => {
renderGoal()
resetGoal()
displayGoal()
});

displayGoal()

itemBtnContainer.addEventListener("click", (e) => {
  //must have a valid data section
  if (e.target.dataset.section) {
    const sectionName = e.target.dataset.section;
    // hide ALL sections
    document.querySelectorAll(".section").forEach((section) => {
      section.hidden = true;
    });
    //get element by id that matches the data value
    // show ONLY the clicked one
    document.getElementById(sectionName).hidden = false;
  }
});

aside.addEventListener("click", (e) => {
  document.querySelectorAll(".item").forEach(btn => btn.classList.remove("active"))
e.target.classList.add("active")
})