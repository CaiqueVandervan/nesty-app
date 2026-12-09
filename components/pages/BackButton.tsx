"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import ArrowLeftIcon from "../icons/ArrowLeftIcon"

const backRoutes: Record<string, string> = {
    "/listas-de-compras/criar": "/listas-de-compras"
}

export default function BackButton() {
    const pathname = usePathname()
    const backHref = backRoutes[pathname]

    if (!backHref) return null

    return (
        <Link href={backHref} aria-label="Voltar"
            className="group flex items-center justify-center gap-2 rounded-xl bg-[#FBF8F2] p-2.5 text-md font-semibold text-[#395E52] shadow-sm cursor-pointer hover:bg-white hover:shadow-lg active:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#395E52] focus-visible:ring-offset-2">
            <span className="flex size-8 items-center justify-center rounded-lg bg-[#395E52] text-[#FBF8F2] transition-all duration-200 ease-out group-hover:-translate-y-0.5 group-active:translate-y-0">
                <ArrowLeftIcon className="size-6" />
            </span>
            <span className="hidden md:inline">Voltar</span>
        </Link>
    )
}