import com from "@xso/com";

import Header from "./base/Header";
import Footer from "./base/Footer";
import Main from "./base/Main";
import {Route, Router} from "../../../router/src/main.js";
import Home from "./pages/Home";
import Components from "./pages/components/Overview";

// LAYOUT
import Containers from "./pages/layout/Containers";
import Grid from "./pages/layout/Grid";
import Columns from "./pages/layout/Columns";
import Gutters from "./pages/layout/Gutters";

// CONTENT
import Typography from "./pages/content/Typography";
import Images from "./pages/content/Images";
import Tables from "./pages/content/Tables";

// FORMS
import FormControl from "./pages/forms/FormControl";
import Select from "./pages/forms/Select";
import ChecksRadios from "./pages/forms/ChecksRadios";
import Range from "./pages/forms/Range";
import InputGroup from "./pages/forms/InputGroup";
import FloatingLabels from "./pages/forms/FloatingLabels";
import FormLayout from "./pages/forms/FormLayout";
import FormValidation from "./pages/forms/FormValidation";

// COMPONENTS
import Accordion from "./pages/components/Accordion";
import Alert from "./pages/components/Alert";
import Avatar from "./pages/components/Avatar";
import Badge from "./pages/components/Badge";
import Breadcrumb from "./pages/components/Breadcrumb";
import Button from "./pages/components/Button";
import ButtonGroup from "./pages/components/ButtonGroup";
import Card from "./pages/components/Card";
import Carousel from "./pages/components/Carousel";
import Chips from "./pages/components/Chips";
import CloseButton from "./pages/components/CloseButton";
import Dialog from "./pages/components/Dialog";
import Drawer from "./pages/components/Drawer";
import ListGroup from "./pages/components/ListGroup";
import Menu from "./pages/components/Menu";
import Nav from "./pages/components/Nav";
import NavOverflowPage from "./pages/components/NavOverflow";
import NavbarPage from "./pages/components/Navbar";
import PaginationPage from "./pages/components/Pagination";
import PlaceholderPage from "./pages/components/Placeholder";
import PopoverPage from "./pages/components/Popover";
import ScrollspyPage from "./pages/components/Scrollspy";
import SpinnerPage from "./pages/components/Spinner";
import StepperPage from "./pages/components/Stepper";
import TabPage from "./pages/components/Tab";
import ToastPage from "./pages/components/Toast";
import TogglerPage from "./pages/components/Toggler";
import TooltipPage from "./pages/components/Tooltip";

function App() {
    this.view(() => [
        { [Header]: {} },
        { [Main]: {
            _: [
                { [Router]: {
                    routes: [
                        { [Route]: {
                            path: '/',
                            component: Home
                        } }, // Route
                        { [Route]: {
                            path: '/components',
                            component: Components
                        } }, // Route

                        /**
                         * LAYOUT
                         */
                        { [Route]: {
                            path: '/layout/containers',
                            component: Containers
                        } }, // Route
                        { [Route]: {
                            path: '/layout/grid',
                            component: Grid
                        } }, // Route
                        { [Route]: {
                            path: '/layout/columns',
                            component: Columns
                        } }, // Route
                        { [Route]: {
                            path: '/layout/gutters',
                            component: Gutters
                        } }, // Route

                        /**
                         * CONTENT
                         */
                        { [Route]: {
                            path: '/content/typography',
                            component: Typography
                        } }, // Route
                        { [Route]: {
                            path: '/content/images',
                            component: Images
                        } }, // Route
                        { [Route]: {
                            path: '/content/tables',
                            component: Tables
                        } }, // Route

                        /**
                         * FORMS
                         */
                        { [Route]: {
                            path: '/forms/form-control',
                            component: FormControl
                        } }, // Route
                        { [Route]: {
                            path: '/forms/select',
                            component: Select
                        } }, // Route
                        { [Route]: {
                            path: '/forms/checks-radios',
                            component: ChecksRadios
                        } }, // Route
                        { [Route]: {
                            path: '/forms/range',
                            component: Range
                        } }, // Route
                        { [Route]: {
                            path: '/forms/input-group',
                            component: InputGroup
                        } }, // Route
                        { [Route]: {
                            path: '/forms/floating-labels',
                            component: FloatingLabels
                        } }, // Route
                        { [Route]: {
                            path: '/forms/form-layout',
                            component: FormLayout
                        } }, // Route
                        { [Route]: {
                            path: '/forms/form-validation',
                            component: FormValidation
                        } }, // Route

                        /**
                         * COMPONENTS
                         */
                        { [Route]: {
                            path: '/components/accordion',
                            component: Accordion
                        } }, // Route
                        { [Route]: {
                            path: '/components/alert',
                            component: Alert
                        } }, // Route
                        { [Route]: {
                            path: '/components/avatar',
                            component: Avatar
                        } }, // Route
                        { [Route]: {
                            path: '/components/badge',
                            component: Badge
                        } }, // Route
                        { [Route]: {
                            path: '/components/breadcrumb',
                            component: Breadcrumb
                        } }, // Route
                        { [Route]: {
                            path: '/components/button',
                            component: Button
                        } }, // Route
                        { [Route]: {
                            path: '/components/button-group',
                            component: ButtonGroup
                        } }, // Route
                        { [Route]: {
                            path: '/components/card',
                            component: Card
                        } }, // Route
                        { [Route]: {
                            path: '/components/carousel',
                            component: Carousel
                        } }, // Route
                        { [Route]: {
                            path: '/components/chips',
                            component: Chips
                        } }, // Route
                        { [Route]: {
                            path: '/components/close-button',
                            component: CloseButton
                        } }, // Route
                        { [Route]: {
                            path: '/components/dialog',
                            component: Dialog
                        } }, // Route
                        { [Route]: {
                            path: '/components/drawer',
                            component: Drawer
                        } }, // Route
                        { [Route]: {
                            path: '/components/list-group',
                            component: ListGroup
                        } }, // Route
                        { [Route]: {
                            path: '/components/menu',
                            component: Menu
                        } }, // Route
                        { [Route]: {
                            path: '/components/nav',
                            component: Nav
                        } }, // Route
                        { [Route]: {
                            path: '/components/nav-overflow',
                            component: NavOverflowPage
                        } }, // Route
                        { [Route]: {
                            path: '/components/navbar',
                            component: NavbarPage
                        } }, // Route
                        { [Route]: {
                            path: '/components/pagination',
                            component: PaginationPage
                        } }, // Route
                        { [Route]: {
                            path: '/components/placeholder',
                            component: PlaceholderPage
                        } }, // Route
                        { [Route]: {
                            path: '/components/popover',
                            component: PopoverPage
                        } }, // Route
                        { [Route]: {
                            path: '/components/scrollspy',
                            component: ScrollspyPage
                        } }, // Route
                        { [Route]: {
                            path: '/components/spinner',
                            component: SpinnerPage
                        } }, // Route
                        { [Route]: {
                            path: '/components/stepper',
                            component: StepperPage
                        } }, // Route
                        { [Route]: {
                            path: '/components/tab',
                            component: TabPage
                        } }, // Route
                        { [Route]: {
                            path: '/components/toast',
                            component: ToastPage
                        } }, // Route
                        { [Route]: {
                            path: '/components/toggler',
                            component: TogglerPage
                        } }, // Route
                        { [Route]: {
                            path: '/components/tooltip',
                            component: TooltipPage
                        } }, // Route
                    ]
                } }, // Router
            ]
        } }, // Main
        { [Footer]: {} },
    ]);
}

export default com(App);
