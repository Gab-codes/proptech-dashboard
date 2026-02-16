import ArrowUp from "../assets/img/arrow-up-green.svg";
import RedArrowDown from "../assets/img/arrow-down-red.svg";
import ArrowDown from "../assets/img/arrow-down-teal.svg";
import budgeting from "../assets/img/Budgeting.svg";
import calender from "../assets/img/Calendar.svg";
import search from "../assets/img/search-icon.svg";
import payout from "../assets/img/Payout.svg";
import marketplace from "../assets/img/Marketplace.svg";
import home from "../assets/img/Home1.svg";
import toolbox from "../assets/img/Toolbox.svg";
import user from "../assets/img/Profile1.svg";
import article from "../assets/img/Article.svg";
import scroll from "../assets/img/Scroll.svg";
import task from "../assets/img/task-square.svg";
import img1 from "../assets/img/img1.webp";
import img2 from "../assets/img/img2.webp";
import img3 from "../assets/img/img3.webp";

export const STATS = [
  {
    label: "Total Sales",
    amount: "₦120,000,000.00",
    amountColor: "text-[#4545FE]",
    trendColor: "text-[#12B76A]",
    trendIcon: ArrowUp,
    trendValue: "+2.5%",
  },
  {
    label: "MRR",
    amount: "₦50,000,000.00",
    amountColor: "text-[#12B76A]",
    trendColor: "text-[#12B76A]",
    trendIcon: ArrowUp,
    trendValue: "+2.5%",
  },
  {
    label: "Commission Revenue",
    amount: "₦200,000,000.00",
    amountColor: "text-[#14B8A6]",
    trendColor: "text-[#12B76A]",
    trendIcon: ArrowDown,
    trendValue: "0.5%",
  },
  {
    label: "GMV",
    amount: "₦100,000,000.00",
    amountColor: "text-[#F04438]",
    trendColor: "text-[#F04438]",
    trendIcon: RedArrowDown,
    trendValue: "0.5%",
  },
];

export const DAYS = ["SUN", "MON", "TUE", "WED", "THURS", "FRI", "SAT"];

export const CALENDAR_GRID = [
  ["29", "30", "31", "Nov 1", "2", "3", "4"],
  ["5", "6", "7", "8", "9", "10", "11"],
  ["12", "13", "14", "15", "16", "17", "18"],
  ["19", "20", "21", "22", "23", "24", "25"],
  ["26", "27", "28", "29", "30", "31", "DEC 1"],
  ["2", "3", "4", "5", "6", "7", "8"],
  ["9", "10", "11", "12", "13", "14", "15"],
];

export const NAV_ICONS: {
  src: string;
  alt: string;
  action?: IconAction;
  tooltip: string;
}[] = [
  {
    src: budgeting,
    alt: "budgeting icon",
    action: "budget",
    tooltip: "Budgeting",
  },
  {
    src: calender,
    alt: "calendar icon",
    action: "calendar",
    tooltip: "Calendar",
  },
  { src: search, alt: "search icon", tooltip: "Search Activity" },
  { src: payout, alt: "payout icon", tooltip: "Payout Center" },
  { src: marketplace, alt: "marketplace icon", tooltip: "Marketplace" },
];

export const NAVITEMS = [
  { href: "#", icon: home, label: "Dashboard", active: true },
  { href: "#", icon: toolbox, label: "Listings" },
  { href: "#", icon: user, label: "Users" },
  { href: "#", icon: article, label: "Request" },
  { href: "#", icon: scroll, label: "Applications" },
  { href: "#", icon: task, label: "Tasks" },
];

export const CAROUSEL_CARDS = [
  {
    tag: "MOST CLICKED",
    title: "Urban Prime Plaza Premiere",
    images: [img1, img2],
  },
  {
    tag: "MOST WATCHLISTED",
    title: "Urban Prime Plaza Premiere",
    images: [img2, img3, img1, img2, img3],
  },
  {
    tag: "HOTTEST LISTING",
    title: "Urban Prime Plaza Premiere",
    images: [img3, img1, img2, img3, img1],
  },
];

export const SALES_DATA = [
  { month: "Jan", blue: 35, green: 27, red: 9 },
  { month: "Feb", blue: 5, green: 27, red: 9 },
  { month: "Mar", blue: 14, green: 6, red: 3 },
  { month: "Apr", blue: 14, green: 25, red: 9 },
  { month: "May", blue: 9, green: 2, red: 7 },
  { month: "Jun", blue: 36, green: 48, red: 7 },
  { month: "Jul", blue: 23, green: 36, red: 17 },
  { month: "Aug", blue: 23, green: 6, red: 17 },
  { month: "Sep", blue: 36, green: 33, red: 6 },
  { month: "Oct", blue: 28, green: 30, red: 10 },
  { month: "Nov", blue: 40, green: 22, red: 12 },
  { month: "Dec", blue: 32, green: 18, red: 8 },
];
