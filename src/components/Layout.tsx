import { NavLink, Outlet } from "react-router-dom";
import { Book, NavHome, NavSettings } from "./Icons";

const items = [
  { to: "/", label: "Belajar", Icon: NavHome, end: true },
  { to: "/materi", label: "Materi", Icon: Book },
  { to: "/settings", label: "Pengaturan", Icon: NavSettings },
];

const Nav = () => (
  <>
    {items.map(({ to, label, Icon, end }) => (
      <NavLink key={to} to={to} end={end} className="navbtn" aria-label={label}>
        <Icon s={30} />
        <span>{label}</span>
      </NavLink>
    ))}
  </>
);

export default function MainLayout() {
  return (
    <div className="layout">
      <aside className="leftbar">
        <Nav />
      </aside>
      <div className="page">
        <Outlet />
      </div>
      <nav className="footnav" aria-label="Utama">
        <Nav />
      </nav>
    </div>
  );
}
