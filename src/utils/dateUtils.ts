export function calculateEndDate(startDateStr: string, dureeStr: string): string {
  if (!startDateStr || !dureeStr) return '';

  let dateObj: Date | null = null;
  const trimmed = startDateStr.trim();

  if (/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) {
    const [y, m, d] = trimmed.split('-').map(Number);
    dateObj = new Date(y, m - 1, d);
  } else if (/^\d{1,2}\/\d{1,2}\/\d{4}$/.test(trimmed)) {
    const [d, m, y] = trimmed.split('/').map(Number);
    dateObj = new Date(y, m - 1, d);
  } else {
    dateObj = new Date(trimmed);
  }

  if (!dateObj || isNaN(dateObj.getTime())) return '';

  const monthsToAdd = parseInt(dureeStr.replace(/\D/g, ''), 10) || 0;
  if (monthsToAdd <= 0) return '';

  const targetDate = new Date(dateObj);
  targetDate.setMonth(targetDate.getMonth() + monthsToAdd);

  const day = String(targetDate.getDate()).padStart(2, '0');
  const month = String(targetDate.getMonth() + 1).padStart(2, '0');
  const year = targetDate.getFullYear();

  return `${day}/${month}/${year}`;
}

export function parseDate(dateStr: string): Date | null {
  if (!dateStr) return null;
  const trimmed = dateStr.trim();
  if (/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) {
    const [y, m, d] = trimmed.split('-').map(Number);
    return new Date(y, m - 1, d);
  } else if (/^\d{1,2}\/\d{1,2}\/\d{4}$/.test(trimmed)) {
    const [d, m, y] = trimmed.split('/').map(Number);
    return new Date(y, m - 1, d);
  }
  const d = new Date(trimmed);
  return isNaN(d.getTime()) ? null : d;
}

export function getDaysUntilEnd(dateFinStr?: string, startDateStr?: string, dureeStr?: string): number | null {
  let endDateStr = dateFinStr;
  if (!endDateStr && startDateStr && dureeStr) {
    endDateStr = calculateEndDate(startDateStr, dureeStr);
  }
  if (!endDateStr) return null;

  const endDate = parseDate(endDateStr);
  if (!endDate) return null;

  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const target = new Date(endDate.getFullYear(), endDate.getMonth(), endDate.getDate());

  const diffTime = target.getTime() - today.getTime();
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
}

export function formatDisplayDate(dateStr: string): string {
  if (!dateStr) return '';
  if (/^\d{4}-\d{2}-\d{2}$/.test(dateStr.trim())) {
    const [y, m, d] = dateStr.trim().split('-');
    return `${d}/${m}/${y}`;
  }
  return dateStr;
}
