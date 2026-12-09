export type ShoppingListProduct = {
    id: string
    name: string
    quantity: number
    unit: string
    bought: boolean
}

export type ShoppingList = {
    id: string
    name: string
    buyingDateLimit: string
    shareWithFamily: boolean
    products: ShoppingListProduct[]
}
