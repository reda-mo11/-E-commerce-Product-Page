// ---------- Cart Counter ----------
let cartCount = 0;

// ---------- Change Main Image ----------
/**
 * يغيّر الصورة الرئيسية عند الضغط على أي thumbnail
 * @param {HTMLElement} thumbEl - العنصر المضغوط عليه
 * @param {string} imageSrc    - رابط الصورة الجديدة
 */
function changeImage(thumbEl, imageSrc) {
    // تغيير مصدر الصورة الرئيسية
    document.getElementById('main-image').src = imageSrc;

    // إزالة الكلاس النشط من كل الصور الصغيرة
    document.querySelectorAll('.thumbnails img').forEach(img => {
        img.classList.remove('active-thumb');
    });

    // إضافة الكلاس النشط للصورة المضغوط عليها
    thumbEl.classList.add('active-thumb');
}

// ---------- Quantity Controls ----------
function increaseQuantity() {
    const input = document.getElementById('quantity');
    input.value = parseInt(input.value) + 1;
}

function decreaseQuantity() {
    const input = document.getElementById('quantity');
    if (parseInt(input.value) > 1) {
        input.value = parseInt(input.value) - 1;
    }
}

// ---------- Add To Cart ----------
/**
 * يضيف المنتج للسلة ويحدّث العداد في الهيدر
 */
function addToCart() {
    const qty = parseInt(document.getElementById('quantity').value);
    cartCount += qty;

    // تحديث رقم السلة في الهيدر
    const cartCountEl = document.getElementById('cart-count');
    if (cartCountEl) cartCountEl.textContent = cartCount;

    showToast(`${qty} item${qty > 1 ? 's' : ''} added to your bag!`);
}

// ---------- Toast Notification ----------
/**
 * يعرض رسالة Toast تختفي بعد 3 ثواني
 * @param {string} msg - النص المراد عرضه
 */
function showToast(msg) {
    const toast = document.getElementById('toast');
    const toastMsg = document.getElementById('toast-msg');

    toastMsg.textContent = msg;
    toast.classList.add('show');

    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// ---------- Wishlist Toggle ----------
/**
 * يفعّل/يلغي زر المفضلة
 */
function toggleWishlist() {
    const btn = document.getElementById('wishlist-btn');
    const isActive = btn.classList.toggle('active');

    btn.textContent = isActive ? '♥' : '♡';
    showToast(isActive ? 'Added to your wishlist!' : 'Removed from wishlist.');
}

// ---------- Color Selector ----------
/**
 * يختار لون الحزام ويحدّث النص المعروض
 * @param {HTMLElement} btn - زر اللون المضغوط
 */
function selectColor(btn) {
    // إزالة الكلاس النشط من كل الألوان
    document.querySelectorAll('.color-btn').forEach(b => b.classList.remove('active'));

    // تفعيل الزر المختار
    btn.classList.add('active');

    // تحديث نص اللون المعروض
    const colorName = btn.getAttribute('data-color');
    document.getElementById('selected-color').textContent = colorName;
}
