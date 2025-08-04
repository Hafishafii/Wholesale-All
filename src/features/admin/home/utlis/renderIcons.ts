import {
    MdShoppingCart,
    MdPayment,
    MdLogin,
    MdPerson,
    MdOutlineAnalytics,
    MdNotifications,
    MdInventory,
    MdPersonAddAlt1,
} from "react-icons/md";
import { type IconType } from "react-icons";

export const renderIcons = (title: string): IconType => {
    const lower = title.toLowerCase();

    if (lower.includes("order")) return MdShoppingCart;
    if (lower.includes("payment")) return MdPayment;
    if (
        lower.includes("login") ||
        lower.includes("signin") ||
        lower.includes("auth")
    )
        return MdLogin;
    if (
        lower.includes("joined") ||
        lower.includes("create account") ||
        lower.includes("signup") ||
        lower.includes("register")
    )
        return MdPersonAddAlt1;
    if (lower.includes("user") || lower.includes("account"))
        return MdPerson;
    if (lower.includes("notification") || lower.includes("alert"))
        return MdNotifications;
    if (
        lower.includes("product") ||
        lower.includes("item") ||
        lower.includes("inventory")
    )
        return MdInventory;
    if (
        lower.includes("analytics") ||
        lower.includes("report") ||
        lower.includes("stat")
    )
        return MdOutlineAnalytics;

    return MdPerson;
};
