import Logo from "../../Logo";
import BackButton from "../BackButton";
import MenuButton from "./MenuButton";
import NotificationsButton from "./NotificationsButton";
import ProfileButton from "./ProfileButton";

export default function Header() {

    return (
        <header className="relative p-6 md:px-7 grid grid-cols-2 md:grid-cols-3 items-center bg-[#F5EBDD] md:bg-transparent">
            <div className="md:hidden">
                <MenuButton />
            </div>

            <div className="flex items-center justify-self-start">
                <BackButton />
            </div>

            <div className="flex justify-self-center">
                <Logo className="size-21 md:size-22" />
            </div>

            <div className="flex items-center gap-3 justify-self-end">
                <NotificationsButton />
                <ProfileButton />
            </div>
        </header>
    )
}