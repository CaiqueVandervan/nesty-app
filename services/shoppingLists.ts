import { ShoppingList } from "@/types/shoppingList";

const shoppingLists: ShoppingList[] = [
    {
        id: "1", name: "Mercado do mês", buyingDateLimit: "2026-11-30", shareWithFamily: true,
        products: [
            { id: "1", name: "Arroz integral", quantity: 2, unit: "kg", bought: true },
            { id: "2", name: "Feijão carioca", quantity: 2, unit: "kg", bought: true },
            { id: "3", name: "Leite integral", quantity: 12, unit: "L", bought: false },
            { id: "4", name: "Café", quantity: 2, unit: "pct", bought: false },
            { id: "5", name: "Detergente", quantity: 3, unit: "un", bought: false },
        ],
    },
    {
        id: "2", name: "Churrasco de sábado", buyingDateLimit: "2026-11-28", shareWithFamily: true,
        products: [
            { id: "1", name: "Picanha", quantity: 2, unit: "kg", bought: true },
            { id: "2", name: "Linguiça toscana", quantity: 1, unit: "kg", bought: false },
            { id: "3", name: "Carvão", quantity: 2, unit: "pct", bought: false },
            { id: "4", name: "Refrigerante", quantity: 4, unit: "L", bought: false },
        ],
    },
    {
        id: "3", name: "Farmácia", buyingDateLimit: "2026-11-26", shareWithFamily: false,
        products: [
            { id: "1", name: "Dipirona", quantity: 1, unit: "cx", bought: false },
            { id: "2", name: "Protetor solar", quantity: 1, unit: "un", bought: false },
            { id: "3", name: "Fio dental", quantity: 2, unit: "un", bought: true },
        ],
    },
    {
        id: "4", name: "Hortifruti", buyingDateLimit: "2026-11-27", shareWithFamily: true,
        products: [
            { id: "1", name: "Banana prata", quantity: 12, unit: "un", bought: false },
            { id: "2", name: "Tomate", quantity: 1, unit: "kg", bought: false },
            { id: "3", name: "Alface", quantity: 2, unit: "un", bought: false },
            { id: "4", name: "Cebola", quantity: 500, unit: "g", bought: false },
        ],
    },
    {
        id: "5", name: "Material escolar", buyingDateLimit: "2026-12-10", shareWithFamily: false,
        products: [
            { id: "1", name: "Caderno 10 matérias", quantity: 2, unit: "un", bought: true },
            { id: "2", name: "Lápis de cor", quantity: 1, unit: "cx", bought: false },
            { id: "3", name: "Borracha", quantity: 3, unit: "un", bought: false },
        ],
    },
    {
        id: "6", name: "Ceia de Natal", buyingDateLimit: "2026-12-23", shareWithFamily: true,
        products: [
            { id: "1", name: "Peru", quantity: 1, unit: "un", bought: false },
            { id: "2", name: "Panetone", quantity: 2, unit: "un", bought: false },
            { id: "3", name: "Uva passa", quantity: 200, unit: "g", bought: false },
            { id: "4", name: "Espumante", quantity: 2, unit: "un", bought: false },
        ],
    },
    {
        id: "7", name: "Mercado do mês", buyingDateLimit: "2026-11-30", shareWithFamily: true,
        products: [
            { id: "1", name: "Açúcar", quantity: 1, unit: "kg", bought: false },
            { id: "2", name: "Óleo de soja", quantity: 2, unit: "un", bought: false },
            { id: "3", name: "Macarrão", quantity: 3, unit: "pct", bought: true },
        ],
    },
    {
        id: "8", name: "Churrasco de sábado", buyingDateLimit: "2026-11-28", shareWithFamily: true,
        products: [
            { id: "1", name: "Fraldinha", quantity: 1.5, unit: "kg", bought: false },
            { id: "2", name: "Pão de alho", quantity: 2, unit: "pct", bought: false },
            { id: "3", name: "Gelo", quantity: 2, unit: "pct", bought: false },
        ],
    },
    {
        id: "9", name: "Farmácia", buyingDateLimit: "2026-11-26", shareWithFamily: false,
        products: [
            { id: "1", name: "Vitamina C", quantity: 1, unit: "cx", bought: false },
            { id: "2", name: "Curativo", quantity: 1, unit: "cx", bought: false },
        ],
    },
    {
        id: "10", name: "Hortifruti", buyingDateLimit: "2026-11-27", shareWithFamily: true,
        products: [
            { id: "1", name: "Maçã", quantity: 6, unit: "un", bought: true },
            { id: "2", name: "Cenoura", quantity: 1, unit: "kg", bought: true },
            { id: "3", name: "Batata", quantity: 2, unit: "kg", bought: false },
        ],
    },
    {
        id: "11", name: "Material escolar", buyingDateLimit: "2026-12-10", shareWithFamily: false,
        products: [
            { id: "1", name: "Mochila", quantity: 1, unit: "un", bought: false },
            { id: "2", name: "Estojo", quantity: 1, unit: "un", bought: false },
            { id: "3", name: "Canetas", quantity: 1, unit: "pct", bought: false },
        ],
    },
    {
        id: "12", name: "Ceia de Natal", buyingDateLimit: "2026-12-23", shareWithFamily: true,
        products: [
            { id: "1", name: "Bacalhau", quantity: 1, unit: "kg", bought: false },
            { id: "2", name: "Azeite", quantity: 1, unit: "un", bought: true },
            { id: "3", name: "Farofa pronta", quantity: 2, unit: "pct", bought: false },
        ],
    },
    {
        id: "13", name: "Farmácia", buyingDateLimit: "2026-11-26", shareWithFamily: false,
        products: [
            { id: "1", name: "Shampoo", quantity: 1, unit: "un", bought: false },
            { id: "2", name: "Pasta de dente", quantity: 2, unit: "un", bought: false },
        ],
    },
    {
        id: "14", name: "Hortifruti", buyingDateLimit: "2026-11-27", shareWithFamily: true,
        products: [
            { id: "1", name: "Laranja", quantity: 2, unit: "kg", bought: false },
            { id: "2", name: "Limão", quantity: 10, unit: "un", bought: false },
            { id: "3", name: "Abobrinha", quantity: 2, unit: "un", bought: false },
        ],
    },
    {
        id: "15", name: "Material escolar", buyingDateLimit: "2026-12-10", shareWithFamily: false,
        products: [
            { id: "1", name: "Cola branca", quantity: 2, unit: "un", bought: false },
            { id: "2", name: "Tesoura sem ponta", quantity: 1, unit: "un", bought: true },
        ],
    },
    {
        id: "16", name: "Ceia de Natal", buyingDateLimit: "2026-12-23", shareWithFamily: true,
        products: [
            { id: "1", name: "Chester", quantity: 1, unit: "un", bought: false },
            { id: "2", name: "Castanhas", quantity: 300, unit: "g", bought: false },
            { id: "3", name: "Suco de uva", quantity: 2, unit: "L", bought: false },
        ],
    },
    {
        id: "17", name: "Mercado do mês", buyingDateLimit: "2026-11-30", shareWithFamily: true,
        products: [
            { id: "1", name: "Sabão em pó", quantity: 1, unit: "un", bought: false },
            { id: "2", name: "Papel higiênico", quantity: 1, unit: "pct", bought: false },
            { id: "3", name: "Ovos", quantity: 30, unit: "un", bought: true },
        ],
    },
    {
        id: "18", name: "Churrasco de sábado", buyingDateLimit: "2026-11-28", shareWithFamily: true,
        products: [
            { id: "1", name: "Coração de frango", quantity: 1, unit: "kg", bought: false },
            { id: "2", name: "Farofa", quantity: 1, unit: "pct", bought: false },
            { id: "3", name: "Cerveja", quantity: 12, unit: "un", bought: false },
        ],
    },
    {
        id: "19", name: "Farmácia", buyingDateLimit: "2026-11-26", shareWithFamily: false,
        products: [
            { id: "1", name: "Álcool em gel", quantity: 1, unit: "un", bought: false },
            { id: "2", name: "Termômetro", quantity: 1, unit: "un", bought: false },
        ],
    },
    {
        id: "20", name: "Hortifruti", buyingDateLimit: "2026-11-27", shareWithFamily: true,
        products: [
            { id: "1", name: "Mamão", quantity: 1, unit: "un", bought: false },
            { id: "2", name: "Pimentão", quantity: 3, unit: "un", bought: true },
            { id: "3", name: "Alho", quantity: 200, unit: "g", bought: false },
        ],
    },
]

export async function getShoppingLists(): Promise<ShoppingList[]> {
    return shoppingLists
}

export async function getShoppingList(id: string): Promise<ShoppingList | undefined> {
    return shoppingLists.find(sl => sl.id === id)
} 