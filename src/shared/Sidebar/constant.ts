import Dashboard from "../../assets/Admin/Icons/dashboard-icon.svg";
import ActiveDashboard from "../../assets/Admin/Icons/dashboard-active-icon.svg";
import Sellers from "../../assets/Admin/Icons/sellers-icon.svg";
import ActiveSellers from "../../assets/Admin/Icons/sellers-active-icon.svg";
import Listings from "../../assets/Admin/Icons/listing-icon.svg";
import ActiveListings from "../../assets/Admin/Icons/listings-active-icon.svg";
import Transactions from "../../assets/Admin/Icons/transaction-icon.svg";
import ActiveTransactions from "../../assets/Admin/Icons/transactions-active-icon.svg";
import Reports from "../../assets/Admin/Icons/flag-icon.svg";
import ActiveReports from "../../assets/Admin/Icons/flag-active-icon.svg";
import Settings from "../../assets/Admin/Icons/setting-icon.svg";
import ActiveSettings from "../../assets/Admin/Icons/setting-active-icon.svg";
import Tickets from "../../assets/Admin/Icons/tickets-icon.svg";
import ActiveTickets from "../../assets/Admin/Icons/tickets-active-icon.svg";
import { BlackBlog, WhiteBlog } from "@src/components/Global/Icon";

interface SidebarChild {
  path: string;
  title: string;
}
interface sidebarProps {
  path: string;
  title: string;
  icons: {
    icon: string;
    activeIcon: string;
  };
  children?: SidebarChild[];
}
export const sidebarData: sidebarProps[] = [
  {
    path: "/admin/dashboard",
    title: "Dashboard",
    icons: {
      icon: Dashboard,
      activeIcon: ActiveDashboard,
    },
  },
  {
    path: "/admin/sub-admins-list",
    title: "Sub Admins",
    icons: {
      icon: Dashboard,
      activeIcon: ActiveDashboard,
    },
  },
  {
    path: "/admin/all-users-list",
    title: "Manage Users",
    icons: {
      icon: Sellers,
      activeIcon: ActiveSellers,
    },
  },
  {
    path: "/admin/manage-sellers",
    title: "Manage Sellers",
    icons: {
      icon: Sellers,
      activeIcon: ActiveSellers,
    },
  },
  {
    path: "/admin/manage-listings",
    title: "Manage Listings",
    icons: {
      icon: Listings,
      activeIcon: ActiveListings,
    },
  },
  {
    path: "/admin/transactions",
    title: "Transactions",
    icons: {
      icon: Transactions,
      activeIcon: ActiveTransactions,
    },
  },
  {
    path: "/admin/verification-requests",
    title: "Plan Verification Requests",
    icons: {
      icon: Transactions,
      activeIcon: ActiveTransactions,
    },
  },
  {
    path: "/admin/reports",
    title: "Flags & Reports",
    icons: {
      icon: Reports,
      activeIcon: ActiveReports,
    },
  },
  {
    path: "/admin/coupons",
    title: "Coupon Codes",
    icons: {
      icon: Reports,
      activeIcon: ActiveReports,
    },
  },

  {
    path: "/admin/tickets",
    title: "Support Tickets",
    icons: {
      icon: Tickets,
      activeIcon: ActiveTickets,
    },
  },
  {
    path: "/admin/blogs",
    title: "Blogs",
    icons: {
      icon: WhiteBlog,
      activeIcon: BlackBlog,
    },
  },
  {
    path: "/admin/manage-sellers",
    title: "Legal Documents",
    icons: {
      icon: Sellers,
      activeIcon: ActiveSellers,
    },
    children: [
      {
        path: "/admin/refund-policy",
        title: "Refund & Cancellation Policy",
      },
      {
        path: "/admin/terms-condition",
        title: "Terms & Condition",
      },
      {
        path: "/admin/privacy-policy",
        title: "Privacy Policy",
      },
      {
        path: "/admin/disclaimer",
        title: "Disclaimer",
      },
      {
        path: "/admin/community-guidelines",
        title: "Community Guidelines",
      },
    ],
  },
  {
    path: "/admin/settings",
    title: "Settings",
    icons: {
      icon: Settings,
      activeIcon: ActiveSettings,
    },
  },
];
