import './style.css'
import heroImg from './assets/hero.png'
import footerImg from './assets/footer.png'

const outlets = [
  {
    name: "Outlet Jakal KM 12.5 UII (Pusat)",
    address: "Jl. Kaliurang km 12.5 Ngaglik Sleman Yogyakarta",
    mapsUrl: "https://maps.app.goo.gl/9UNr9GMyByR4GVFf6"
  },
  {
    name: "Outlet Borobudur",
    address: "Jl. Pramudyawardhani, Alfamart Borobudur, Magelang, Jawa Tengah",
    mapsUrl: "https://maps.app.goo.gl/XBNnKLcE4zjZpaKs6"
  }
];

document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
<div class="landing-container">

  <!-- Header Section -->
  <header class="brand-header" style="text-align: center; margin-bottom: 24px;">
    <img src="${heroImg}" alt="Roti Bakar Wisuda" class="profile-image" />

  </header>

  <!-- Main Action Cards -->
  <main class="action-section">
    
    <!-- Primary CTA (RPW App) -->
    <a href="https://order.rotibakar-wisuda.my.id" target="_blank" class="link-card primary-app" style="background: linear-gradient(135deg, #f39c12, #e67e22); color: #fff; border-radius: 22px; padding: 18px; text-decoration: none; display: flex; align-items: center; justify-content: center; gap: 12px; font-weight: 800; box-shadow: 0 10px 25px rgba(0,0,0,.18); margin-bottom: 14px;">
      🔥 Order via RPW App (Diskon 10%)
    </a>

    <!-- Delivery Platforms Grid -->
    <div class="delivery-grid" style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; margin-bottom: 14px;">
      <a href="https://wa.me/6285814973157" target="_blank" class="link-btn whatsapp" style="border-radius: 22px; padding: 14px; font-weight: 800; font-size: 14px; box-shadow: 0 10px 25px rgba(0,0,0,.18);">
        💬 WhatsApp
      </a>
      <a href="https://shopee.co.id/universal-link/now-food/shop/23168987" target="_blank" class="link-btn shopeefood" style="border-radius: 22px; padding: 14px; font-weight: 800; font-size: 14px; box-shadow: 0 10px 25px rgba(0,0,0,.18);">
        🛵 ShopeeFood
      </a>
      <a href="https://gofood.link/a/TLyYtib" target="_blank" class="link-btn gofood" style="border-radius: 22px; padding: 14px; font-weight: 800; font-size: 14px; box-shadow: 0 10px 25px rgba(0,0,0,.18);">
        🛵 GoFood
      </a>
      <a href="https://r.grab.com/o/YBNzMv2i" target="_blank" class="link-btn grabfood" style="border-radius: 22px; padding: 14px; font-weight: 800; font-size: 14px; box-shadow: 0 10px 25px rgba(0,0,0,.18);">
        🛵 GrabFood
      </a>
    </div>

    <!-- Instagram -->
    <a href="https://instagram.com/rotibakar.wisuda" target="_blank" class="link-btn instagram" style="border-radius: 22px; margin-bottom: 14px; box-shadow: 0 10px 25px rgba(0,0,0,.18);">
      📸 Instagram
    </a>

    <!-- Outlet Selection Section -->
    <div class="outlet-wrapper" style="background: rgba(255,255,255,0.85); backdrop-filter: blur(8px); padding: 18px; border-radius: 18px; margin-bottom: 14px; box-shadow: 0 8px 20px rgba(0,0,0,.12);">
      <h4 style="text-align: center; color: var(--brown); font-size: 1.1rem; margin-bottom: 12px; font-weight: 800;">📍 PILIH LOKASI OUTLET</h4>
      <div class="outlet-list" style="display: flex; flex-direction: column; gap: 10px;">
        ${outlets.map(outlet => `
          <a href="${outlet.mapsUrl}" target="_blank" class="link-btn" style="background: white; border: 1px solid var(--border); padding: 14px; font-size: 14px; text-align: center; border-radius: 14px; font-weight: 700; display: block; text-decoration: none; color: var(--brown);">
            📍 <strong>${outlet.name}</strong><br>
            <span style="font-size: 12px; color: var(--text); font-weight: normal;">${outlet.address}</span>
          </a>
        `).join('')}
      </div>
    </div>

    <!-- Review Google Maps CTA -->
    <a href="https://maps.app.goo.gl/9UNr9GMyByR4GVFf6" target="_blank" class="link-btn" style="background: white; border-radius: 22px; box-shadow: 0 10px 25px rgba(0,0,0,.18);">
      ⭐ Review di Google Maps
    </a>

  </main>

  <!-- Footer -->
  <footer>
    <img src="${footerImg}" alt="Roti Bakar Wisuda" class="footer-logo" />
    <p>© 2026 Roti Bakar Wisuda</p>
  </footer>

</div>
`