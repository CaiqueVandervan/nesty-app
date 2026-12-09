import NotificationsIcon from "../../icons/NotificationsIcon";

export default function NotificationsButton() {

    return (
        <button className="group text-[#395E52] cursor-pointer transition-colors hover:text-[#2E4C42]">
            <NotificationsIcon className="size-6 transition-transform duration-200 group-hover:-translate-y-0.5 group-active:translate-y-0" />
        </button>
    )
}