import { useState } from "react";
import logoImg from "../assets/logo.png";

export default function Navbar() {
  const [active, setActive] = useState("INTRO");

  const menu = [
    { id: "intro", displayName: "INTRO," },
    { id: "project", displayName: "PROJECT," },
    { id: "stack", displayName: "STACK," },
    { id: "contact", displayName: "CONTACT" }
  ];

  return (
    <div className="navbar-wrapper">
      <div className="container">
        <nav className="navbar">
          <div className="logo">
            <img src={logoImg} alt="" />
          </div>

          <ul className="menu">
            {menu.map((item) => (
              <li
                key={item}
                className={active === item ? "active" : ""}
                onClick={() => setActive(item)}
              >
                <a href={`#${item.id}`}>
                  {item.displayName}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </div>
  );
}