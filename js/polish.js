function proIcon(name) {
  const paths = {
    bag: '<path d="M5 8h14l1 13H4L5 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
    search: '<circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 4 4"/>',
    arrow: '<path d="M5 12h14"/><path d="m13 6 6 6-6 6"/>',
    leaf: '<path d="M20 4c-8 0-14 3-14 10a6 6 0 0 0 6 6c7 0 10-6 8-16Z"/><path d="M4 20c2-5 5-8 11-11"/>',
    book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v17H6.5A2.5 2.5 0 0 0 4 22.5z"/><path d="M4 5.5v17"/><path d="M8 7h8M8 11h8"/>',
    atom: '<circle cx="12" cy="12" r="2"/><ellipse cx="12" cy="12" rx="9" ry="4"/><ellipse cx="12" cy="12" rx="9" ry="4" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="9" ry="4" transform="rotate(120 12 12)"/>',
    spark: '<path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z"/><path d="m19 16 .8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16Z"/>',
    history: '<path d="M3 12a9 9 0 1 0 2.6-6.4L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l3 2"/>',
    child: '<circle cx="12" cy="7" r="3"/><path d="M6 21v-2a6 6 0 0 1 12 0v2"/><path d="M8 13h8"/>',
    star: '<path d="m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3Z"/>'
  };
  return `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${paths[name] || paths.leaf}</svg>`;
}

function proCategoryIcon(id) {
  const icons = { novels: 'book', science: 'atom', self: 'spark', kids: 'child', history: 'history', religion: 'star' };
  return proIcon(icons[id] || 'book');
}

function proEscape(value) {
  return String(value || '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
}

function googleBookCover(book) {
  return `https://books.google.com/books/content?id=${encodeURIComponent(book.googleId)}&printsec=frontcover&img=1&zoom=2`;
}

function googleBookLink(book) {
  return `https://books.google.com/books?id=${encodeURIComponent(book.googleId)}`;
}
function formatPrice(price) {
  const amount = Math.round(Number(price || 0) * 10);
  return `${new Intl.NumberFormat('ar-EG').format(amount)} ج.م.`;
}

function updateCartBadge() {
  const badge = document.getElementById('cartCount');
  if (badge) badge.textContent = cartCount();
}

function showToast(message) {
  let toast = document.getElementById('toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast';
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
}

function addToCart(id, quantity, unitPrice) {
  const book = bookById(id);
  if (!book || book.stock < 1) {
    showToast('هذا الكتاب غير متوفر حالياً');
    return;
  }
  const count = Math.max(1, Math.floor(Number(quantity) || 1));
  const cart = cartGet();
  const item = cart.find(entry => entry.id === Number(id));
  const nextQuantity = Math.min(book.stock, (item ? item.qty : 0) + count);
  const selectedPrice = Math.max(0, Number(unitPrice ?? (item?.unitPrice ?? book.price)));
  if (item) {
    item.qty = nextQuantity;
    item.unitPrice = Math.min(Number(item.unitPrice ?? book.price), selectedPrice);
  } else cart.push({ id: Number(id), qty: nextQuantity, unitPrice: selectedPrice });
  cartSave(cart);
  updateCartBadge();
  showToast(`أُضيف «${book.title}» إلى سلتك`);
}

function bookCard(book) {
  const cover = googleBookCover(book);
  const status = book.stock > 0 ? 'متوفر' : 'نفد';
  const currentPrice = Number(book.salePrice ?? book.price);
  const sale = book.salePrice !== undefined && book.salePrice < book.price;
  return `<article class="book-card">
    <a href="book.html?id=${encodeURIComponent(book.id)}">
      <div class="book-cover"><img src="${cover}" alt="غلاف كتاب ${proEscape(book.title)} من Google Books" loading="lazy" width="600" height="760" onerror="this.hidden=true">${sale ? '<span class="sale-tag">خصم ١٥٪</span>' : ''}</div>
    </a>
    <a href="book.html?id=${encodeURIComponent(book.id)}"><h3 class="book-title">${proEscape(book.title)}</h3></a>
    <p class="book-author">${proEscape(book.author)}</p>
    <div class="book-price"><span>${formatPrice(currentPrice)}${sale ? `<del>${formatPrice(book.price)}</del>` : ''}</span><button class="btn" type="button" ${book.stock < 1 ? 'disabled' : ''} onclick="addToCart(${Number(book.id)}, 1, ${currentPrice})">${book.stock < 1 ? 'غير متوفر' : `${proIcon('bag')} أضف للسلة`}</button></div>
    <span class="book-stock">${status} · ${Number(book.stock)} نسخة</span>
    <a class="book-source" href="${googleBookLink(book)}" target="_blank" rel="noopener noreferrer">مصدر الغلاف: Google Books</a>
  </article>`;
}

function renderHeader(active) {
  const header = document.getElementById('siteHeader');
  if (!header) return;
  header.className = 'site-header';
  header.innerHTML = `
    <a class="brand" href="index.html"><span class="brand-mark" aria-hidden="true">م</span><span>مكتبة الصفحات</span></a>
    <nav class="nav-links" aria-label="التنقل الرئيسي">
      <a href="index.html" ${active === 'home' ? 'class="active" aria-current="page"' : ''}>الرئيسية</a>
      <a href="books.html" ${active === 'books' ? 'class="active" aria-current="page"' : ''}>الكتب</a>
      <a href="offers.html" ${active === 'offers' ? 'class="active" aria-current="page"' : ''}>العروض</a>
      <a href="about.html" ${active === 'about' ? 'class="active" aria-current="page"' : ''}>عن المكتبة</a>
      <a href="contact.html" ${active === 'contact' ? 'class="active" aria-current="page"' : ''}>تواصل معنا</a>
    </nav>
    <div class="search-bar">
      <input type="search" id="globalSearch" aria-label="ابحث عن كتاب" placeholder="ابحث عن كتاب أو مؤلف">
      <a class="btn btn-outline" href="cart.html" aria-label="سلة الشراء، ${cartCount()} كتب">${proIcon('bag')}<span>السلة</span><span id="cartCount" class="cart-badge">${cartCount()}</span></a>
    </div>`;
  const input = document.getElementById('globalSearch');
  input.addEventListener('keydown', event => {
    if (event.key === 'Enter' && input.value.trim()) location.href = `books.html?q=${encodeURIComponent(input.value.trim())}`;
  });
}

function renderProFooter() {
  document.querySelectorAll('.footer-split').forEach(footer => {
    footer.className = 'site-footer';
    footer.innerHTML = `
      <div>
        <a class="brand" href="index.html"><span class="brand-mark" aria-hidden="true">م</span><span>مكتبة الصفحات</span></a>
        <p>مساحة هادئة لاكتشاف حكايتك وفكرتك القادمة.</p>
        <p>صور الأغلفة من <a class="google-credit" href="https://books.google.com/" target="_blank" rel="noopener noreferrer">Google Books</a></p>
      </div>
      <nav aria-label="روابط المتجر"><h2>تصفّح</h2><a href="books.html">كل الكتب</a><a href="offers.html">العروض</a><a href="about.html">عن المكتبة</a></nav>
      <nav aria-label="روابط المساعدة"><h2>نحن هنا للمساعدة</h2><a href="contact.html">تواصل معنا</a><a href="cart.html">سلة الشراء</a></nav>
      <div class="footer-meta">© 2026 مكتبة الصفحات. الأسعار والمخزون المعروض بيانات تجريبية.</div>`;
  });
}

document.addEventListener('DOMContentLoaded', renderProFooter);
