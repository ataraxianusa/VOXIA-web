import { DEFAULT_WA_CONSULTATION_URL, SITE_INFO } from '@/utils/constants';

export type NavRoute = 'home' | 'odoo' | 'privacy';

interface NavLinkItem {
  label: string;
  href: string;
  route?: NavRoute;
  external?: boolean;
}

const NAV_LINKS: NavLinkItem[] = [
  { label: 'Beranda', href: SITE_INFO.links.home, route: 'home' },
  { label: 'Solusi Odoo', href: SITE_INFO.links.odoo, route: 'odoo' },
  { label: 'MaxxSales', href: SITE_INFO.links.maxxsales, external: true },
  { label: 'InvezThink', href: SITE_INFO.links.invezthink, external: true },
];

function renderDesktopLink(item: NavLinkItem, activeRoute: NavRoute): string {
  const isActive = item.route === activeRoute;
  const activeClass = isActive
    ? 'text-[#00704A] font-semibold border-b-2 border-[#3DC58E] pb-1'
    : 'text-[#022A1F]/80 hover:text-[#00704A] font-medium';
  const externalAttrs = item.external ? 'target="_blank" rel="noopener noreferrer"' : '';
  const ariaCurrent = isActive ? 'aria-current="page"' : '';

  return `<a href="${item.href}" ${externalAttrs} ${ariaCurrent} class="text-sm transition-colors ${activeClass}">${item.label}</a>`;
}

function renderMobileLink(item: NavLinkItem, activeRoute: NavRoute): string {
  const isActive = item.route === activeRoute;
  const activeClass = isActive
    ? 'bg-[#E8F8F1] text-[#00704A] font-semibold'
    : 'text-[#022A1F] hover:bg-[#F4F7F5] font-medium';
  const externalAttrs = item.external ? 'target="_blank" rel="noopener noreferrer"' : '';
  const ariaCurrent = isActive ? 'aria-current="page"' : '';

  return `<a href="${item.href}" ${externalAttrs} ${ariaCurrent} class="mobile-nav-link block rounded-lg px-4 py-3 text-base transition-colors ${activeClass}">${item.label}</a>`;
}

export function initNavbar(activeRoute: NavRoute): void {
  const container = document.getElementById('site-navbar');
  if (!container) return;

  container.innerHTML = `
    <header class="sticky top-0 z-50 border-b border-[#022A1F]/10 bg-white/95 backdrop-blur-md">
      <div class="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <a href="${SITE_INFO.links.home}" class="flex items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00704A] rounded-lg">
          <img
            src="/images/voxia-logo.jpeg"
            alt="Logo VOXIA"
            width="40"
            height="40"
            class="h-10 w-10 rounded-lg object-cover shadow-xs"
          />
          <span class="text-xl font-extrabold tracking-tight text-[#022A1F]">VOXIA</span>
        </a>

        <nav aria-label="Navigasi utama" class="hidden items-center gap-7 md:flex">
          ${NAV_LINKS.map((link) => renderDesktopLink(link, activeRoute)).join('')}
        </nav>

        <div class="hidden items-center gap-3 md:flex">
          <a
            href="${DEFAULT_WA_CONSULTATION_URL}"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center justify-center rounded-lg bg-[#00704A] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#022A1F] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3DC58E]"
          >
            Konsultasi Gratis
          </a>
        </div>

        <button
          id="mobile-menu-button"
          type="button"
          aria-expanded="false"
          aria-controls="mobile-menu"
          aria-label="Buka menu navigasi"
          class="inline-flex items-center justify-center rounded-lg border border-[#022A1F]/15 p-2 text-[#022A1F] transition-colors hover:bg-[#F4F7F5] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00704A] md:hidden"
        >
          <svg id="mobile-menu-icon-open" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
          <svg id="mobile-menu-icon-close" class="hidden h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <div id="mobile-menu" class="hidden border-t border-[#022A1F]/10 bg-white px-4 pb-5 pt-3 md:hidden">
        <nav aria-label="Navigasi mobile" class="space-y-1">
          ${NAV_LINKS.map((link) => renderMobileLink(link, activeRoute)).join('')}
        </nav>
        <div class="mt-4 border-t border-[#022A1F]/10 pt-4">
          <a
            href="${DEFAULT_WA_CONSULTATION_URL}"
            target="_blank"
            rel="noopener noreferrer"
            class="mobile-nav-link flex w-full items-center justify-center rounded-lg bg-[#00704A] px-4 py-3 text-base font-semibold text-white transition-colors hover:bg-[#022A1F]"
          >
            Konsultasi Gratis
          </a>
        </div>
      </div>
    </header>
  `;

  const menuButton = document.getElementById('mobile-menu-button');
  const mobileMenu = document.getElementById('mobile-menu');
  const iconOpen = document.getElementById('mobile-menu-icon-open');
  const iconClose = document.getElementById('mobile-menu-icon-close');

  if (!menuButton || !mobileMenu || !iconOpen || !iconClose) return;

  const setMenuState = (isOpen: boolean) => {
    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi');
    mobileMenu.classList.toggle('hidden', !isOpen);
    iconOpen.classList.toggle('hidden', isOpen);
    iconClose.classList.toggle('hidden', !isOpen);
  };

  menuButton.addEventListener('click', () => {
    const isCurrentlyOpen = menuButton.getAttribute('aria-expanded') === 'true';
    setMenuState(!isCurrentlyOpen);
  });

  mobileMenu.querySelectorAll('.mobile-nav-link').forEach((link) => {
    link.addEventListener('click', () => setMenuState(false));
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
      setMenuState(false);
    }
  });
}
