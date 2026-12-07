import '@/styles/main.css';
import { initNavbar } from '@/components/navbar';
import { initFooter } from '@/components/footer';
import { buildWhatsAppUrl } from '@/utils/constants';

interface CalculatorInputs {
  employees: number;
  dailyManualHours: number;
  branches: number;
}

const WORKING_DAYS_PER_MONTH = 26;
const AUTOMATION_EFFICIENCY = 0.65;

function calculateMonthlySavedHours(inputs: CalculatorInputs): number {
  const branchMultiplier = 1 + (inputs.branches - 1) * 0.2;
  const teamMultiplier = 1 + (inputs.employees - 1) * 0.03;
  const totalManualHours =
    inputs.dailyManualHours * WORKING_DAYS_PER_MONTH * branchMultiplier * teamMultiplier;
  return Math.max(1, Math.round(totalManualHours * AUTOMATION_EFFICIENCY));
}

function initTimeSavingsCalculator(): void {
  const employeesInput = document.getElementById('calc-employees') as HTMLInputElement | null;
  const hoursInput = document.getElementById('calc-hours') as HTMLInputElement | null;
  const branchesInput = document.getElementById('calc-branches') as HTMLInputElement | null;

  const employeesValue = document.getElementById('calc-employees-value');
  const hoursValue = document.getElementById('calc-hours-value');
  const branchesValue = document.getElementById('calc-branches-value');
  const resultHours = document.getElementById('calc-result-hours');
  const resultDays = document.getElementById('calc-result-days');
  const waCta = document.getElementById('calc-wa-cta') as HTMLAnchorElement | null;

  if (
    !employeesInput ||
    !hoursInput ||
    !branchesInput ||
    !employeesValue ||
    !hoursValue ||
    !branchesValue ||
    !resultHours ||
    !resultDays ||
    !waCta
  ) {
    return;
  }

  const updateCalculation = () => {
    const employees = Number(employeesInput.value);
    const dailyManualHours = Number(hoursInput.value);
    const branches = Number(branchesInput.value);

    const savedHours = calculateMonthlySavedHours({
      employees,
      dailyManualHours,
      branches,
    });
    const equivalentWorkdays = (savedHours / 8).toFixed(1).replace('.0', '');

    employeesValue.textContent = `${employees} orang`;
    hoursValue.textContent = `${dailyManualHours} jam/hari`;
    branchesValue.textContent = `${branches} cabang/channel`;
    resultHours.textContent = `${savedHours} jam`;
    resultDays.textContent = `${equivalentWorkdays} hari kerja`;

    const waMessage = `Halo Tim VOXIA, saya menghitung potensi efisiensi Odoo di voxia.id/odoo (${employees} karyawan, ${dailyManualHours} jam rekap/hari, ${branches} cabang/channel) dengan estimasi hemat sekitar ${savedHours} jam/bulan. Saya ingin konsultasi kebutuhan usaha saya.`;
    waCta.href = buildWhatsAppUrl(waMessage);
  };

  employeesInput.addEventListener('input', updateCalculation);
  hoursInput.addEventListener('input', updateCalculation);
  branchesInput.addEventListener('input', updateCalculation);

  updateCalculation();
}

document.addEventListener('DOMContentLoaded', () => {
  initNavbar('odoo');
  initFooter();
  initTimeSavingsCalculator();
});
