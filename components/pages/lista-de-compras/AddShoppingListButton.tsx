import AddIcon from "@/components/icons/AddIcon";
import Link from "next/link";

export default function AddShoppingListButton() {
    return (
        <Link className="group z-2 flex items-center justify-center gap-2 rounded-xl bg-[#FBF8F2] p-2.5 text-md font-semibold text-[#395E52] shadow-sm cursor-pointer hover:bg-white hover:shadow-lg active:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBF8F2] focus-visible:ring-offset-2 focus-visible:ring-offset-[#395E52]"
            href="/listas-de-compras/criar">
            <span className="flex size-8 items-center justify-center rounded-lg bg-[#395E52] text-[#FBF8F2] transition-all duration-200 ease-out group-hover:-translate-y-0.5 group-active:translate-y-0">
                <AddIcon className="size-6" />
            </span>
            Lista de Compras
        </Link>
    )
}