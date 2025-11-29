let books = [];
const imageUrl =
  "https://m.media-amazon.com/images/I/71ZB18P3inL._SY522_.jpg";

const titleInput = document.getElementById("title");
const authorInput = document.getElementById("author");
const categoryInput = document.getElementById("category");
const booksContainer = document.getElementById("booksContainer");
const filterCategory = document.getElementById("filterCategory");

document.getElementById("addBook").addEventListener("click", () => {
  const title = titleInput.value.trim();
  const author = authorInput.value.trim();
  const category = categoryInput.value;

  if (!title || !author) {
    alert("Please fill all fields");
    return;
  }

  const book = { title, author, category, imageUrl };
  books.push(book);

  renderBooks(books);

  titleInput.value = "";
  authorInput.value = "";
});

// Random color generator
function getRandomColor() {
  const colors = ["#ffe6e6", "#e6f0ff", "#e8ffe6", "#fff3cc", "#f2e6ff"];
  return colors[Math.floor(Math.random() * colors.length)];
}

// Sort A → Z
document.getElementById("sortAZ").addEventListener("click", () => {
  books.sort((a, b) => a.title.localeCompare(b.title));
  renderBooks(books);
});

// Sort Z → A
document.getElementById("sortZA").addEventListener("click", () => {
  books.sort((a, b) => b.title.localeCompare(a.title));
  renderBooks(books);
});

// Filter
filterCategory.addEventListener("change", () => {
  const filterValue = filterCategory.value;

  if (filterValue === "All") {
    renderBooks(books);
  } else {
    const filtered = books.filter(b => b.category === filterValue);
    renderBooks(filtered);
  }
});

function renderBooks(list) {
  booksContainer.innerHTML = "";

  list.forEach((book, index) => {
    const card = document.createElement("div");
    card.className = "book-card";

    // Apply random background color
    card.style.backgroundColor = getRandomColor();

    card.innerHTML = `
      <img src="${book.imageUrl}">
      <h3>${book.title}</h3>
      <p><strong>Author:</strong> ${book.author}</p>
      <p><strong>Category:</strong> ${book.category}</p>
      <button class="delete-btn" onclick="deleteBook(${index})">Delete</button>
    `;

    booksContainer.appendChild(card);
  });
}

function deleteBook(index) {
  books.splice(index, 1);
  renderBooks(books);
}
