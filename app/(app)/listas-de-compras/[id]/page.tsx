import PageHeader from "@/components/pages/PageHeader"
import CartIcon from "@/components/icons/CartIcon"
import FamilyIcon from "@/components/icons/FamilyIcon"
import { getShoppingList } from "@/services/shoppingLists"
import { notFound } from "next/navigation"

export default async function ShoppingListIdPage({ params }: { params: Promise<{ id: string }> }) {

    const { id } = await params

    const mockShoppingList = await getShoppingList(id)

    if (!mockShoppingList) notFound()

    const boughtCount = mockShoppingList.products.filter((p) => p.bought).length
    const totalCount = mockShoppingList.products.length
    const progress = totalCount === 0 ? 0 : Math.round((boughtCount / totalCount) * 100)

    return (
        <section className="flex flex-1 flex-col w-full h-full">
            <PageHeader
                title={mockShoppingList.name}
                subTitle={`Comprar até ${mockShoppingList.buyingDateLimit}`}
                icon={<CartIcon className="size-8 md:size-10" />}
            >
                {mockShoppingList.shareWithFamily && (
                    <span className="flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-sm font-semibold text-white">
                        <FamilyIcon className="size-4" />
                        Compartilhada com a família
                    </span>
                )}
            </PageHeader>

            <div className="mt-6 flex flex-col gap-4 rounded-xl border border-[#E2D6C4] bg-white p-4 md:p-5">
                <div className="flex flex-col gap-2">
                    <div className="flex items-center justify-between gap-2">
                        <h2 className="text-lg font-bold text-[#395E52]">Produtos</h2>
                        <p className="text-sm text-[#6B5A4A]">
                            <span className="font-bold text-[#395E52]">{boughtCount}</span> de {totalCount} comprados
                        </p>
                    </div>

                    <div className="h-2 w-full overflow-hidden rounded-full bg-[#E2D6C4]">
                        <div className="h-full rounded-full bg-[#395E52] transition-all"
                            style={{ width: `${progress}%` }} />
                    </div>
                </div>

                <ul className="flex flex-col gap-2">
                    {mockShoppingList.products.map((product) => (
                        <li key={product.id}
                            className={`flex items-center gap-3 rounded-lg border border-[#E2D6C4] py-2.5 pr-3 pl-3 ${product.bought ? "bg-[#F3EFE7]" : "bg-[#FBF8F2]"}`}>

                            <span className={`grid size-5 shrink-0 place-items-center rounded-md border-2 text-xs font-bold text-white ${product.bought ? "border-[#395E52] bg-[#395E52]" : "border-[#B5A797] bg-white"}`}>
                                {product.bought && "✓"}
                            </span>

                            <span className={`min-w-0 flex-1 truncate font-semibold ${product.bought ? "text-[#B5A797] line-through" : "text-[#2F2A24]"}`}>
                                {product.name}
                            </span>

                            <span className="shrink-0 text-sm font-bold text-[#395E52] tabular-nums">
                                {product.quantity} <span className="font-medium text-[#6B5A4A]">{product.unit}</span>
                            </span>
                        </li>
                    ))}
                </ul>

                <div className="flex items-center justify-between gap-4 border-t border-[#E2D6C4] pt-4">
                    <p className="text-sm text-[#6B5A4A]">
                        {boughtCount === totalCount
                            ? "Todos os produtos foram comprados!"
                            : `Faltam ${totalCount - boughtCount} produtos`}
                    </p>

                    <button type="button"
                        className="flex h-12 cursor-pointer items-center gap-2 rounded-lg bg-[#395E52] px-8 text-base font-bold text-white md:h-10 md:text-sm 2xl:h-14 2xl:text-lg hover:bg-[#2E4C42]">
                        ✓ Concluir lista
                    </button>
                </div>
            </div>
        </section>
    )
}