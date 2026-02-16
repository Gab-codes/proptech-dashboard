type CalendarDropdownProps = {
  isCalendarOpen: boolean;
  setIsCalendarOpen: (open: boolean) => void;
  buttonRef: React.RefObject<HTMLDivElement>;
};

type IconAction = "budget" | "calendar" | undefined;
