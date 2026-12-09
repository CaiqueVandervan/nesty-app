import Link from "next/link"
import FamilyIcon from "@/components/icons/FamilyIcon"
import { CompletedShoppingList } from "@/types/completedShoppingList"

interface ListOfCompletedShoppingListProps {
    completedShoppingLists: CompletedShoppingList[]
}

export default function ListOfCompletedShoppingList({ completedShoppingLists }: ListOfCompletedShoppingListProps) {

    if (completedShoppingLists.length === 0) {
        return (
            <p className="mt-6 text-center text-sm text-[#6B5A4A]">
                Nenhuma lista concluída ainda.
            </p>
        )
    }

    return (
        <section className="mt-6 flex flex-col flex-1 gap-3 md:overflow-y-auto">
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
                {completedShoppingLists.map((list) => (
                    <li key={list.id}>

                        <Link href={`/historico/${list.id}`}
                            className="flex h-full flex-col gap-3 rounded-xl border border-[#E2D6C4] bg-white p-4 transition-colors hover:border-[#395E52]">

                            <div className="flex items-start justify-between gap-2">
                                <h3 className="font-bold text-[#395E52] 2xl:text-lg">{list.name}</h3>

                                {list.shareWithFamily && (
                                    <span title="Compartilhada com a família"
                                        className="flex shrink-0 items-center gap-1 rounded-full bg-[#395E52]/10 px-2 py-0.5 text-xs font-semibold text-[#395E52]">
                                        <FamilyIcon className="size-3.5" />
                                        Família
                                    </span>
                                )}
                            </div>

                            <div className="flex items-center justify-between gap-2 text-sm text-[#6B5A4A]">
                                <p>
                                    Concluída em <span className="font-semibold">{list.completedAt}</span>
                                </p>

                                <span className="shrink-0 rounded-full bg-[#F3EFE7] px-2 py-0.5 text-xs font-semibold text-[#6B5A4A]">
                                    {list.products.length} produtos
                                </span>
                            </div>
                        </Link>
                    </li>
                ))}
            </ul>
        </section>
    )
}
