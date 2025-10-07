// قائمة الكتب مع التصنيفات والكتاب
const books = [
    { title: "قضية سْتَايلز الغامضة", author: "أغاثا كريستي", category: "mystery" },
    { title: "جريمة في ملعب الفولف", author: "أغاثا كريستي", category: "crime" },
    { title: "موت اللورد إدجوير", author: "أغاثا كريستي", category: "mystery" },
    { title: "الرمز الغامض", author: "آرثر كونان دويل", category: "crime" },
    { title: "مغامرة كعكة العيد", author: "أغاثا كريستي", category: "mystery" },
    { title: "الساعات", author: "أغاثا كريستي", category: "thriller" },
    // أضف المزيد من الكتب هنا
];

// عرض الكتب في الموقع
function displayBooks(bookList) {
    const booksContainer = document.getElementById('books-list');
    booksContainer.innerHTML = '';} // إفراغ المنطقة قبل إضافة الكتب

    bookList.forEach(book ) 
    {
        const bookElement = document.createElement('div');
        bookElement.classList.add('book');
        bookElement.innerHTML = `
            <h3>${book.title}</h3>
            <p>الكاتب: ${book.author}</p>
            <p>التصنيف: ${book.category}</p>
        `;
        booksContainer.appendChild(bookElement);}


// فلترة الكتب حسب التصنيف والكاتب
document.getElementById('category-select').addEventListener('change', function () {
    const category = this.value;
    const author = document.getElementById('author-select').value;
    filterBooks(category, author);
});

document.getElementById('author-select').addEventListener('change', function () {
    const author = this.value;
    const category = document.getElementById('category-select').value;
    filterBooks(category, author);
});

// دالة للفلترة
function filterBooks(category, author) {
    let filteredBooks = books;

    if (category !== "all") {
        filteredBooks = filteredBooks.filter(book => book.category === category);
    }

    if (author !== "all") {
        filteredBooks = filteredBooks.filter(book => book.author === author);
    }

    displayBooks(filteredBooks);
}

let currentPage = 0;

function nextPage() {
  const book = document.querySelector('.book');
  const pages = document.querySelectorAll('.page');
  if (currentPage < pages.length - 1) {
    currentPage++;
    book.style.transform = `translateX(-${currentPage * 800}px)`;
  }
}

function prevPage() {
  const book = document.querySelector('.book');
  if (currentPage > 0) {
    currentPage--;
    book.style.transform = `translateX(-${currentPage * 800}px)`;
  }
}
