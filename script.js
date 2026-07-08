const books = [
  {
    title: "It Ends With Us",
    author: "Colleen Hoover",
    img: "https://m.media-amazon.com/images/I/81s0B6NYXML._AC_UF1000,1000_QL80_.jpg"
  },
  {
    title: "It Starts With Us",
    author: "Colleen Hoover",
    img: "https://www.colleenhoover.com/cdn/shop/files/ItStartswithUs.jpg?v=1692195207"
  },
  {
    title: "Twisted Love (Série Twisted Tome 1)",
    author: "Ana Huang",
    img: "https://cdn1.booknode.com/book_cover/5202/twisted_tome_1_twisted_love-5201612-264-432.webp"
  },
  {
    title: "Twisted Games (Série Twisted Tome 2)",
    author: "Ana Huang",
    img: "https://i0.wp.com/lifeaccordingtojamie.com/wp-content/uploads/2022/10/Twisted-Games.jpg?resize=1140%2C1520&ssl=1"
  },
  {
    title: "Twisted Hate (Série Twisted Tome 3)",
    author: "Ana Huang",
    img: "https://bookhero.co.nz/cdn/shop/files/9780349434339.jpg?v=1726008294"
  },
  {
    title: "Twisted Lies (Série Twisted Tome 4)",
    author: "Ana Huang",
    img: "https://anahuang.com/wp-content/uploads/2023/02/Screen-Shot-2023-02-10-at-11.47.40-AM.png"
  },
  {
    title: "Mile High",
    author: "Liz Tomforde",
    img: "https://mylibrairie.ma/22323-medium_default/mile-high-windy-city-book-1-de-liz-tomforde.jpg"
  },
  {
    title: "أبابيل",
    author: "أحمد آل حمدان",
    img: "https://ma.jumia.is/unsafe/fit-in/680x680/filters:fill(white)/product/43/563246/2.jpg?9148"
  },
  {
    title: "أرض زيكولا",
    author: "عمرو عبد الحميد",
    img: "https://upload.wikimedia.org/wikipedia/ar/9/98/%D8%A3%D8%B1%D8%B6_%D8%B2%D9%8A%D9%83%D9%88%D9%84%D8%A7.jpg"
  },
  {
    title: "The Fine Print",
    author: "Lauren Asher",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRRM-C-uQflLGRUa7ZZUyotSvdtF1lSFGJS9A&s"
  },
  {
    title: "The Spanish Love Deception",
    author: "Elena Armas",
    img: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1610900883i/54189398.jpg"
  },
  {
    title: "My fault",
        author: "Mercedes Ron",
        img: "https://mylibrairie.ma/23196-home_default/my-fault-de-mercedes-ron.jpg"
  },
  {
    title: "The Deal",
    author: "Elle Kennedy",
    img: "https://cdn1.booknode.com/book_cover/5293/off_campus_tome_1_the_deal-5292637-264-432.webp"
  },
  {
    title: "A Court of Thorns and Roses",
    author: "Sarah J. Maas",
    img: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1620324329i/50659467.jpg"
  },
  {
    title: "The Love Hypothesis",
    author: "Ali Hazelwood",
    img: "https://i.gr-assets.com/images/S/compressed.photo.goodreads.com/books/1611937942l/56732449.jpg"
  },
  {
    title: "The housemaid's secret",
    author: "Freida McFafeedn",
    img: "https://mylibrairie.ma/21982-home_default/the-housemaid-s-secret-de-freida-mcfadden-.jpg"
  },
];

const grid = document.getElementById('bookGrid');

books.forEach(book => {
  const bookCard = document.createElement('div');
  bookCard.classList.add('book');
  bookCard.innerHTML = `
    <div class="book-image-wrapper">
      <img src="${book.img}" alt="${book.title}" loading="lazy" />
    </div>
    <div class="book-content">
      <h3>${book.title}</h3>
      <p>${book.author}</p>
      <button class="book-action">Ajouter au panier</button>
    </div>
  `;
  grid.appendChild(bookCard);
});
