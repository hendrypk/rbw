import './style.css'
import heroImg from './assets/hero.png'
import footerImg from './assets/footer.png'

document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
<div class="landing">

  <img
    src="${heroImg}"
    alt="Roti Bakar Wisuda"
    class="profile-image"
  />

  <div class="promo">
    🔥 DISKON 50% SEMUA VARIAN
    <span>10 - 15 Juni 2026</span>
  </div>

  <div class="links">

    <a
      href="https://wa.me/6285814973157"
      target="_blank"
      class="link-btn whatsapp"
    >
      💬 Pesan via WhatsApp
    </a>

    <a
      href="https://shopee.co.id/universal-link/now-food/shop/23168987"
      target="_blank"
      class="link-btn shopefood"
    >
      🛵 Order via ShopeeFood
    </a>

    <a
      href="https://instagram.com/rotibakar.wisuda"
      target="_blank"
      class="link-btn"
    >
      📸 Instagram
    </a>

    <a
      href="https://maps.app.goo.gl/9UNr9GMyByR4GVFf6"
      target="_blank"
      class="link-btn"
    >
      📍 Lokasi Outlet
    </a>

    <a
      href="https://maps.app.goo.gl/9UNr9GMyByR4GVFf6"
      target="_blank"
      class="link-btn"
    >
      ⭐ Review di Google Maps
    </a>

  </div>



<footer>
  <img
    src="${footerImg}"
    alt="Roti Bakar Wisuda"
    class="footer-logo"
  />

  <p>© 2026 Roti Bakar Wisuda</p>
</footer>

</div>
`