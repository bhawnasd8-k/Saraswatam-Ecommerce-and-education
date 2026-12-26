import Link from "next/link";

const menus = [
  {
    title: "Dashboard",
    icon: "fa-solid fa-house",
    link: "/dashboard",
  },
  {
    title: "My Orders",
    icon: "fa-solid fa-box",
    link: "/account/purchase-history",
    active: true,
  },
  {
    title: "My Books",
    icon: "fa-solid fa-book",
    link: "/my-books",
  },
  {
    title: "E-Books",
    icon: "fa-solid fa-book-open",
    link: "/ebooks",
  },
  {
    title: "MCQ Tests",
    icon: "fa-solid fa-file-circle-check",
    link: "/mcq-tests",
  },
  {
    title: "Wishlist",
    icon: "fa-regular fa-heart",
    link: "/wishlist",
  },
  {
    title: "DIGITAL BOOK",
    icon: "fa-solid fa-download",
    link: "/downloads",
  },
  {
    title: "Addresses",
    icon: "fa-solid fa-location-dot",
    link: "/addresses",
  },
  {
    title: "Profile Settings",
    icon: "fa-solid fa-user-gear",
    link: "/account",
  },
  {
    title: "Logout",
    icon: "fa-solid fa-right-from-bracket",
    link: "/logout",
  },
];

export default function Sidebar() {
  return (
    <div className="card border-0 shadow-sm rounded-4 h-100">
      <div className="card-body p-0">

        {/* Logo */}

        {/* <div className="text-center border-bottom py-4">

          <img
            src="/images/logo.png"
            alt="logo"
            className="img-fluid"
            style={{ maxWidth: "170px" }}
          />

        </div> */}

        {/* Menu */}

        <ul className="list-unstyled mb-0">

          {menus.map((menu, index) => (
            <li key={index}>
              <Link
                href={menu.link}
                className={`d-flex align-items-center px-4 py-3 text-decoration-none ${
                  menu.active ? "bg-warning text-dark fw-bold" : "text-dark"
                }`}
              >
                <i className={`${menu.icon} me-3`}></i>

                {menu.title}
              </Link>
            </li>
          ))}

        </ul>
      </div>
    </div>
  );
}