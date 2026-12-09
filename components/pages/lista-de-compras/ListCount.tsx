import { ShoppingList } from "@/types/shoppingList"

interface ListCountProps {
    shoppingLists: ShoppingList[]
}

export default function ListCount({ shoppingLists }: ListCountProps) {
    return (
        <div className="flex gap-2">
            <div className="flex flex-col items-center rounded-xl bg-white/10 px-4 py-2">
                <span className="text-2xl font-bold text-white">{shoppingLists.length}</span>
                <span className="text-xs text-[#E2D6C4]">listas</span>
            </div>

            <div className="flex flex-col items-center rounded-xl bg-white/10 px-4 py-2">
                <span className="text-2xl font-bold text-white">{shoppingLists.filter((sl) => sl.shareWithFamily).length}</span>
                <span className="text-xs text-[#E2D6C4]">com a família</span>
            </div>
        </div>
    )
}