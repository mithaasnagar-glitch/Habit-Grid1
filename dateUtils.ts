export const formatDate = (date: Date): string => {
  return date.toISOString().split('T')[0];
};

export const getToday = (): string => {
  return formatDate(new Date());
};

export const getLast30Days = (): string[] => {
  const days: string[] = [];
  const today = new Date();

  for (let i = 29; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(today.getDate() - i);
    days.push(formatDate(date));
  }

  return days;
};

export const getLast35Days = (): string[] => {
  const days: string[] = [];
  const today = new Date();

  for (let i = 34; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(today.getDate() - i);
    days.push(formatDate(date));
  }

  return days;
};

export const calculateStreak = (completedDates: string[]): number => {
  if (completedDates.length === 0) return 0;

  const sortedDates = completedDates.sort().reverse();
  const today = getToday();

  let streak = 0;
  let currentDate = new Date(today);

  for (let i = 0; i < sortedDates.length; i++) {
    const checkDate = formatDate(currentDate);

    if (sortedDates[i] === checkDate) {
      streak++;
      currentDate.setDate(currentDate.getDate() - 1);
    } else if (i === 0 && sortedDates[i] !== today) {
      break;
    } else {
      break;
    }
  }

  return streak;
};
