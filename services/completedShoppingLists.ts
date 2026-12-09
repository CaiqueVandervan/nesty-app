import { CompletedShoppingList } from "@/types/completedShoppingList"

const completedShoppingLists: CompletedShoppingList[] = [
    {
        id: "1",
        name: "Mercado do mês",
        completedAt: "2026-11-30",
        shareWithFamily: true,
        products: [
            { id: "1", name: "Arroz integral", quantity: 2, unit: "kg" },
            { id: "2", name: "Feijão carioca", quantity: 2, unit: "kg" },
            { id: "3", name: "Leite integral", quantity: 12, unit: "L" },
            { id: "4", name: "Café", quantity: 2, unit: "pct" },
            { id: "5", name: "Detergente", quantity: 3, unit: "un" },
            { id: "6", name: "Papel higiênico", quantity: 1, unit: "pct" },
        ],
    },
    {
        id: "2",
        name: "Churrasco de sábado",
        completedAt: "2026-11-28",
        shareWithFamily: true,
        products: [
            { id: "1", name: "Picanha", quantity: 2, unit: "kg" },
            { id: "2", name: "Linguiça toscana", quantity: 1, unit: "kg" },
            { id: "3", name: "Carvão", quantity: 2, unit: "pct" },
            { id: "4", name: "Pão de alho", quantity: 2, unit: "pct" },
            { id: "5", name: "Refrigerante", quantity: 4, unit: "L" },
        ],
    },
    {
        id: "3",
        name: "Farmácia",
        completedAt: "2026-11-26",
        shareWithFamily: false,
        products: [
            { id: "1", name: "Dipirona", quantity: 1, unit: "cx" },
            { id: "2", name: "Protetor solar", quantity: 1, unit: "un" },
            { id: "3", name: "Fio dental", quantity: 2, unit: "un" },
        ],
    },
    {
        id: "4",
        name: "Hortifruti",
        completedAt: "2026-11-22",
        shareWithFamily: true,
        products: [
            { id: "1", name: "Banana prata", quantity: 12, unit: "un" },
            { id: "2", name: "Tomate", quantity: 1, unit: "kg" },
            { id: "3", name: "Alface", quantity: 2, unit: "un" },
            { id: "4", name: "Cebola", quantity: 500, unit: "g" },
        ],
    },
]

export async function getCompletedShoppingLists(): Promise<CompletedShoppingList[]> {
    return completedShoppingLists
}

export async function getCompletedShoppingList(id: string): Promise<CompletedShoppingList | undefined> {
    return completedShoppingLists.find((list) => list.id === id)
}
