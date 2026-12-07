import { DEFAULT_WA_CONSULTATION_URL, SITE_INFO } from '@/utils/constants';

export function initFooter(): void {
  const container = document.getElementById('site-footer');
  if (!container) return;

  const year = new Date().getFullYear();

  container.innerHTML = `
    <footer class="bg-[#022A1F] text-white">
      <div class="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div class="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div class="md:col-span-5">
            <a href="${SITE_INFO.links.home}" class="inline-flex items-center gap-3">
              <img
                src="/images/voxia-logo.jpeg"
                alt="Logo VOXIA"
                width="44"
                height="44"
                class="h-11 w-11 rounded-lg border border-white/15 object-cover shadow-xs"
              />
              <span class="text-xl font-extrabold tracking-tight text-white">VOXIA</span>
            </a>
            <p class="mt-4 max-w-md text-sm leading-relaxed text-white/80">
              Bagian dari <strong class="font-semibold text-white">${SITE_INFO.company}</strong>. Kami membantu pemilik usaha merapikan operasional harian lewat Odoo dan mendorong pertumbuhan penjualan bersama ekosistem MaxxSales.id &amp; InvezThink.
            </p>
          </div>

          <div class="md:col-span-3">
            <h3 class="text-sm font-semibold uppercase tracking-wider text-[#3DC58E]">Ekosistem</h3>
            <ul class="mt-4 space-y-2.5 text-sm text-white/80">
              <li><a href="${SITE_INFO.links.home}" class="transition-colors hover:text-[#3DC58E]">Beranda</a></li>
              <li><a href="${SITE_INFO.links.odoo}" class="transition-colors hover:text-[#3DC58E]">Solusi Odoo</a></li>
              <li><a href="${SITE_INFO.links.maxxsales}" target="_blank" rel="noopener noreferrer" class="transition-colors hover:text-[#3DC58E]">MaxxSales.id</a></li>
              <li><a href="${SITE_INFO.links.invezthink}" target="_blank" rel="noopener noreferrer" class="transition-colors hover:text-[#3DC58E]">InvezThink</a></li>
              <li><a href="${SITE_INFO.links.privacy}" class="transition-colors hover:text-[#3DC58E]">Kebijakan Privasi</a></li>
            </ul>
          </div>

          <div class="md:col-span-4">
            <h3 class="text-sm font-semibold uppercase tracking-wider text-[#3DC58E]">Kantor &amp; Kontak</h3>
            <p class="mt-4 text-sm font-semibold text-white">${SITE_INFO.company}</p>
            <p class="mt-1 text-sm leading-relaxed text-white/75">
              ${SITE_INFO.addressLines.join('<br>')}
            </p>
            <ul class="mt-4 space-y-2 text-sm text-white/85">
              <li>
                WhatsApp:
                <a href="${DEFAULT_WA_CONSULTATION_URL}" target="_blank" rel="noopener noreferrer" class="font-medium text-[#3DC58E] hover:underline">
                  ${SITE_INFO.phoneDisplay}
                </a>
              </li>
              <li>
                Email:
                <a href="mailto:${SITE_INFO.email}" class="font-medium text-[#3DC58E] hover:underline">
                  ${SITE_INFO.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div class="mt-10 border-t border-white/15 pt-6 text-center text-xs text-white/70 sm:flex sm:items-center sm:justify-between sm:text-left">
          <p>&copy; ${year} ${SITE_INFO.company}. Seluruh hak cipta dilindungi.</p>
          <p class="mt-2 sm:mt-0">voxia.id — Surabaya, Indonesia</p>
        </div>
      </div>
    </footer>
  `;
}
