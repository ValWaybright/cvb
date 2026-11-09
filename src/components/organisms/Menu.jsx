import { NavLink } from 'react-router-dom';

function HomeIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <path d="M9 22V12h6v10" />
    </svg>
  );
}

function InfoIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <path d="M12 16v-4M12 8h.01" />
    </svg>
  );
}

function CollectionIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="7" width="20" height="14" rx="2" />
      <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-10 5L2 7" />
    </svg>
  );
}

function UserIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c0-4 4-6 8-6s8 2 8 6" />
    </svg>
  );
}

const links = [
  { to: '/', label: 'Accueil', icon: HomeIcon },
  { to: '/a-propos', label: 'À propos', icon: InfoIcon },
  { to: '/collection', label: 'Collection', icon: CollectionIcon },
  { to: '/contact', label: 'Contact', icon: MailIcon },
  { to: '/compte', label: 'Compte', icon: UserIcon },
];

function Menu() {
  return (
    <header className="fixed top-0 left-0 w-full z-50 flex justify-center pt-6 pb-4">
      <nav>
        <ul className="flex items-center gap-2 bg-white rounded-full shadow-[0_4px_12px_rgba(0,0,0,0.1)] px-3 py-2">
          {links.map(({ to, label, icon: Icon }) => (
            <li key={to}>
              <NavLink
                to={to}
                title={label}
                aria-label={label}
                className={({ isActive }) =>
                  `flex items-center justify-center w-10 h-10 rounded-full transition-colors duration-300 ${
                    isActive
                      ? 'bg-[#0c0e09] text-white'
                      : 'text-[#0c0e09] hover:bg-[#f3f3f3]'
                  }`
                }
              >
                <Icon />
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
export default Menu;