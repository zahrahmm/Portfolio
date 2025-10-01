import Link from "next/link";

interface NavLinkProps {
  href: string;
  title: string;
  darkMode: boolean;
}

const NavLink = ({ href, title, darkMode }: NavLinkProps) => {
  return (
    <Link
      href={href}
      className={`block py-2 pl-3 pr-4 sm:text-xl rounded md:p-0 transition-colors duration-300 hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-purple-600 hover:to-pink-600
        ${darkMode ? "text-gray-300" : "text-gray-700 "}`}
    >
      {title}
    </Link>
  );
};

export default NavLink;
