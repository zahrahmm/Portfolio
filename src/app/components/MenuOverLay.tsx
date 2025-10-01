import NavLink from "./NavLink";

interface LinkItem {
  path: string;
  title: string;
}

interface MenuOverlayProps {
  links: LinkItem[];
  darkMode: boolean;
}

const MenuOverlay = ({ links, darkMode }: MenuOverlayProps) => {
  return (
    <ul className="flex flex-col py-4 items-center">
      {links.map((link, index) => (
        <li key={index}>
          <NavLink href={link.path} title={link.title} darkMode={darkMode} />
        </li>
      ))}
    </ul>
  );
};

export default MenuOverlay;
