import { NavLink } from "react-router-dom";

const Header = () => {

    return (
        <div>
            <ul class="nav nav-tabs">
                <li class="nav-item">
                    <NavLink
                        to="/"
                        end
                        className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}
                    >
                        Home
                    </NavLink>
                </li>
                <li class="nav-item">
                    <NavLink
                        to="/filter"
                        className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}
                    >
                        Filter
                    </NavLink>
                </li>
                <li class="nav-item">
                    <NavLink
                        to="/debounce"
                        className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}
                    >
                        Debounce vs Throttle
                    </NavLink>
                </li>
                <li class="nav-item">
                    <a class="nav-link disabled" href="#" tabindex="-1" aria-disabled="true">Disabled</a>
                </li>
            </ul>
        </div>
    );

}

export default Header;