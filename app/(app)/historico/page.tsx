import PageHeader from "@/components/pages/PageHeader"
import HistoryIcon from "@/components/icons/HistoryIcon"
import ListOfCompletedShoppingList from "@/components/pages/historico/ListOfCompletedShoppingList"
import { getCompletedShoppingLists } from "@/services/completedShoppingLists"

export default async function HistoryPage() {

    const completedShoppingLists = await getCompletedShoppingLists()

    return (
        <section className="flex flex-1 flex-col w-full h-full">
            <PageHeader
                title="Histórico"
                subTitle="Listas de compras concluídas"
                icon={<HistoryIcon className="size-8 md:size-10" />}
            >
                <div className="flex gap-2">
                    <div className="flex flex-col items-center rounded-xl bg-white/10 px-4 py-2">
                        <span className="text-2xl font-bold text-white">{completedShoppingLists.length}</span>
                        <span className="text-xs text-[#E2D6C4]">concluídas</span>
                    </div>
                </div>
            </PageHeader>

            <ListOfCompletedShoppingList completedShoppingLists={completedShoppingLists} />
        </section>
    )
}
