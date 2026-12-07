import '@/styles/main.css';
import { initNavbar } from '@/components/navbar';
import { initFooter } from '@/components/footer';

document.addEventListener('DOMContentLoaded', () => {
  initNavbar('privacy');
  initFooter();
});
