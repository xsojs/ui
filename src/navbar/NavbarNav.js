import com from "@xso/com";

import Nav from "../nav/Nav";

const NavbarNav = com(function NavbarNav(props) {
    this.view(()=> [
        { [Nav]: {
            ...props,
            bar: true,
        } }
    ]);
});

export default NavbarNav;
