import { notFound } from "next/navigation"
import PageHeader from "@/components/pages/PageHeader"
import HistoryIcon from "@/components/icons/HistoryIcon"
import FamilyIcon from "@/components/icons/FamilyIcon"
import { getCompletedShoppingList } from "@/services/completedShoppingLists"

export default async function CompletedShoppingListPage({ params }: { params: Promise<{ id: string }> }) {

    const { id } = await params

    const completedShoppingList = await getCompletedShoppingList(id)

    if (!completedShoppingList) notFound()

    return (
        <section className="flex flex-1 flex-col w-full h-full">
            <PageHeader
                title={completedShoppingList.name}
                subTitle={`Concluída em ${completedShoppingList.completedAt}`}
                icon={<HistoryIcon className="size-8 md:size-10" />}
            >
                {completedShoppingList.shareWithFamily && (
                    <span className="flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-sm font-semibold text-white">
                        <FamilyIcon className="size-4" />
                        Compartilhada com a família
                    </span>
                )}
            </PageHeader>

            <div className="mt-6 flex flex-col gap-4 rounded-xl border border-[#E2D6C4] bg-white p-4 md:p-5">
                <div className="flex items-center justify-between gap-2">
                    <h2 className="text-lg font-bold text-[#395E52]">Produtos comprados</h2>
                    <p className="text-sm text-[#6B5A4A]">
                        <span className="font-bold text-[#395E52]">{completedShoppingList.products.length}</span> produtos
                    </p>
                </div>

                <ul className="flex flex-col gap-2">
                    {completedShoppingList.products.map((product) => (
                        <li key={product.id}
                            className="flex items-center gap-3 rounded-lg border border-[#E2D6C4] bg-[#FBF8F2] py-2.5 pr-3 pl-3">

                            <span className="min-w-0 flex-1 truncate font-semibold text-[#2F2A24]">
                                {product.name}
                            </span>

                            <span className="shrink-0 text-sm font-bold text-[#395E52] tabular-nums">
                                {product.quantity} <span className="font-medium text-[#6B5A4A]">{product.unit}</span>
                            </span>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    )
}
