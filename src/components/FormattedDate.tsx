import { isToday, isYesterday, isThisWeek, format, subWeeks } from "date-fns";

export const formatMessageTime = (sentAt: string) => {
  const date = new Date(sentAt);
  const now = new Date();

  if (isToday(date)) {
    return `Today at ${format(date, "h:mm a")}`;
  } else if (isYesterday(date)) {
    return `Yesterday at ${format(date, "h:mm a")}`;
  } else if (isThisWeek(date, { weekStartsOn: 1 })) {
    return `${format(date, "EEEE")} at ${format(date, "h:mm a")}`;
  } else if (date > subWeeks(now, 1)) {
    return `Last ${format(date, "EEEE")} at ${format(date, "h:mm a")}`;
  } else {
    return format(date, "MMM d, yyyy 'at' h:mm a");
  }
};
