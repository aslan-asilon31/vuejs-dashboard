/** @format */

import { reactive } from "vue";

interface sumMenuDownType {
  child?: string;
  to?: string;
}
interface subMenuType {
  menu?: string;
  to?: string;
  className?: string;
  subMenuDownItems?: sumMenuDownType[];
}

interface menuType {
  icons?: string;
  title?: string;
  className?: string;
  to?: string;
  subMenuItems?: subMenuType[];
}

const MenuItems = reactive<menuType[]>([
  {
    icons: "flaticon-layout",
    title: "Dashboard",
    className: "sub-menu",
    subMenuItems: [
      { menu: "Dashboard Light", to: "/" },
      { menu: "Dashboard Dark", to: "/index-2" },
      { menu: "Project", to: "/projects" },
      { menu: "Contact", to: "/contacts" },
      { menu: "Kanban", to: "/kanban" },
      { menu: "Calendar", to: "/calendar" },
      { menu: "Messages", to: "/messages" },
    ],
  },
  {
    icons: "flaticon-monitor",
    title: "Apps",
    className: "sub-menu",
    subMenuItems: [
      { menu: "Profile", to: "/app-profile" },
      //   { menu: "Edit Profile", to: "/edit-profile" },
      { menu: "Post Details", to: "/post-details" },
      // {
      //   menu: "Users Manager",
      //   className: "sub-menu-down",
      //   subMenuDownItems: [
      //     { child: "User", to: "/user" },
      //     { child: "Add User", to: "/edit-profile" },
      //     // { child: 'Roles Listing', to: '/user-roles' },
      //     // { child: 'Add Roles', to: '/add-role' },
      //     { child: "Profile 1", to: "/app-profile-1" },
      //     { child: "Profile 2", to: "/app-profile-2" },
      //     { child: "Edit Profile", to: "/edit-profile" },
      //     { child: "Post Details", to: "/post-details" },
      //   ],
      // },
      // {
      //   menu: 'Customer Manager',
      //   className: 'sub-menu-down',
      //   subMenuDownItems: [
      //     { child: 'Customer', to: '/customer' },
      //     { child: 'Customer Profile', to: '/customer-profile' }
      //   ]
      // },
      // { menu: 'Contacts', to: '/contacts' },
      // {
      //   menu: "Project",
      //   className: "sub-menu-down",
      //   subMenuDownItems: [
      //     { child: "Project List", to: "/project-list" },
      //     { child: "Project Card", to: "/project-card" },
      //   ],
      // },
      // {
      //   menu: "User",
      //   className: "sub-menu-down",
      //   subMenuDownItems: [
      //     { child: "User List", to: "/user-list-datatable" },
      //     { child: "User Card", to: "/user-list-column" },
      //   ],
      // },
      // {
      //   menu: "Contact",
      //   className: "sub-menu-down",
      //   subMenuDownItems: [
      //     { child: "Contact List", to: "/contact-list" },
      //     { child: "Contact Card", to: "/contact-card" },
      //   ],
      // },
      {
        menu: "Email",
        className: "sub-menu-down",
        subMenuDownItems: [
          { child: "Compose", to: "/email-compose" },
          { child: "Inbox", to: "/email-inbox" },
          { child: "Read", to: "/email-read" },
        ],
      },
      { menu: "Calendar", to: "/app-calender" },
      {
        menu: "Shop",
        className: "sub-menu-down",
        subMenuDownItems: [
          { child: "Product Grid", to: "/ecom-product-grid" },
          { child: "Product List", to: "/ecom-product-list" },
          { child: "Product Details", to: "/ecom-product-detail" },
          { child: "Order", to: "/ecom-product-order" },
          { child: "Checkout", to: "/ecom-checkout" },
          { child: "Invoice", to: "/ecom-invoice" },
          { child: "Customers", to: "/ecom-customers" },
        ],
      },
    ],
  },
  {
    icons: "flaticon-bar-chart-1",
    title: "Charts",
    className: "sub-menu",
    subMenuItems: [
      { menu: "Flot", to: "/chart-flot" },
      { menu: "Apax", to: "/chart-apax" },
      { menu: "Chartjs", to: "/chart-chartjs" },
    ],
  },
  {
    icons: "flaticon-web",
    title: "Bootstrap",
    className: "sub-menu",
    subMenuItems: [
      { menu: "Accordion", to: "/ui-accordion" },
      { menu: "Alert", to: "/ui-alert" },
      { menu: "Badge", to: "/ui-badge" },
      { menu: "Button", to: "/ui-button" },
      { menu: "Modal", to: "/ui-modal" },
      { menu: "Button Group", to: "/ui-button-group" },
      { menu: "List Group", to: "/ui-list-group" },
      { menu: "Media Object", to: "/ui-media-object" },
      { menu: "Cards", to: "/ui-card" },
      { menu: "Carousel", to: "/ui-carousel" },
      { menu: "Dropdown", to: "/ui-dropdown" },
      { menu: "Popover", to: "/ui-popover" },
      { menu: "Progressbar", to: "/ui-progressbar" },
      { menu: "Tab", to: "/ui-tab" },
      //   { menu: "Offcanvas", to: "/ui-offcanvas" },
      //   { menu: "Toasts", to: "/ui-toasts" },
      //   { menu: "Spinners", to: "/ui-spinners" },
      //   { menu: "Scrollspy", to: "/ui-scrollspy" },
      //   { menu: "Range Slider", to: "/ui-range-slider" },
      //   { menu: "Placeholder", to: "/ui-placeholder" },
      //   { menu: "Object Fit", to: "/ui-object-fit" },
      //   { menu: "Navbar", to: "/ui-navbar" },
      //   { menu: "Colors", to: "/ui-colors" },
      //   { menu: "Breadcrumb", to: "/ui-breadcrumb" },
      { menu: "Typography", to: "/ui-typography" },
      { menu: "Pagination", to: "/ui-pagination" },
      { menu: "Grid", to: "/ui-grid" },
    ],
  },

  {
    icons: "flaticon-plugin",
    title: "Plugins",
    className: "sub-menu",
    subMenuItems: [
      { menu: "Select 2", to: "/uc-select2" },
      { menu: "Nestable", to: "/uc-nestable" },
      { menu: "Sweet Alert", to: "/uc-sweetalert" },
      { menu: "Toastr", to: "/uc-toastr" },
      { menu: "Jqv Map", to: "/map-jqvmap" },
      { menu: "Light Gallery", to: "/uc-lightgallery" },
    ],
  },
  {
    icons: "flaticon-admin",
    title: "Widget",
    to: "/widget-basic",
  },
  {
    icons: "flaticon-contract",
    title: "Forms",
    className: "sub-menu",
    subMenuItems: [
      { menu: "Form Elements", to: "/form-element" },
      { menu: "Wizard", to: "/form-wizard" },
      { menu: "CkEditor", to: "/form-ckeditor" },
      { menu: "Pickers", to: "/form-pickers" },
      { menu: "Form Validate", to: "/form-validation" },
    ],
  },
  {
    icons: "flaticon-table",
    title: "Table",
    className: "sub-menu",
    subMenuItems: [
      { menu: "Bootstrap", to: "/table-bootstrap-basic" },
      { menu: "Datatable", to: "/table-datatable-basic" },
    ],
  },
  {
    icons: "flaticon-newsletter",
    title: "Pages",
    className: "sub-menu",
    subMenuItems: [
      { menu: "Register", to: "/page-register" },
      { menu: "Login", to: "/page-login" },
      {
        menu: "Error",
        className: "sub-menu-down",
        subMenuDownItems: [
          { child: "Error 400", to: "/page-error-400" },
          { child: "Error 403", to: "/page-error-403" },
          { child: "Error 404", to: "/page-error-404" },
          { child: "Error 500", to: "/page-error-500" },
          { child: "Error 503", to: "/page-error-503" },
        ],
      },
      { menu: "Lock Screen", to: "/page-lock-screen" },
      //   { menu: "Empty Page", to: "/empty-page" },
    ],
  },

  //   {
  //     icons: "flaticon-bar-chart-1",
  //     title: "CMS",
  //     className: "sub-menu",
  //     subMenuItems: [
  //       { menu: "Content", to: "/content" },
  //       { menu: "Add Content", to: "/add-content" },
  //       { menu: "Menus", to: "/menu" },
  //       { menu: "Email Template", to: "/email-template" },
  //       { menu: "Add Email", to: "/add-email" },
  //       { menu: "Blog", to: "/blog" },
  //       // { menu: "Add Content", to: "/add-content" },
  //       { menu: "Add Blog", to: "/add-blog" },
  //       { menu: "Blog Category", to: "/blog-category" },
  //     ],
  //   },
  //   {
  //     icons: "fa-regular fa-gear fw-bold",
  //     title: "Profile",
  //     className: "sub-menu",
  //     subMenuItems: [
  //       { menu: "Overview", to: "/profile/overview" },
  //       { menu: "Projects", to: "/profile/projects" },
  //       { menu: "Projects Details", to: "/profile/projects-details" },
  //       { menu: "Campaigns", to: "/profile/campaigns" },
  //       { menu: "Documents", to: "/profile/documents" },
  //       { menu: "Followers", to: "/profile/followers" },
  //       { menu: "Activity", to: "/profile/activity" },
  //     ],
  //   },
  //   {
  //     icons: "fa-regular fa-user fw-bold",
  //     title: "Accounts",
  //     className: "sub-menu",
  //     subMenuItems: [
  //       { menu: "Overview", to: "/account/overview" },
  //       { menu: "Settings", to: "/account/settings" },
  //       { menu: "Security", to: "/account/security" },
  //       { menu: "Activity", to: "/account/activity" },
  //       { menu: "Billing", to: "/account/billing" },
  //       { menu: "Statements", to: "/account/statements" },
  //       { menu: "Referrals", to: "/account/referrals" },
  //       { menu: "Api keys", to: "/account/api-keys" },
  //       { menu: "Logs", to: "/account/logs" },
  //     ],
  //   },

  //   {
  //     icons: "fa-solid fa-robot",
  //     title: "AIKit",
  //     className: "sub-menu",
  //     subMenuItems: [
  //       { menu: "Auto Writer", to: "/aikit/auto-write" },
  //       { menu: "Scheduler", to: "/aikit/scheduled" },
  //       { menu: "Repurpose", to: "/aikit/repurpose" },
  //       { menu: "RSS", to: "/aikit/rss" },
  //       { menu: "Chatbot", to: "/aikit/chatbot" },
  //       { menu: "Fine-tune Models", to: "/aikit/fine-tune-models" },
  //       { menu: "AI Menu Prompts", to: "/aikit/prompt" },
  //       { menu: "Settings", to: "/aikit/setting" },
  //       { menu: "Export/Import Settings", to: "/aikit/import" },
  //     ],
  //   },

  // { icons: SVGImage.iconSvg3, title: "Projects", to: "/project" },

  // { icons: "flaticon-381-settings-2", title: "Widget", to: "/widget-basic" },

  // { title: "Table", className: "menu-title" },

  //   { title: "Forms", className: "menu-title" },
]);
export default MenuItems;
