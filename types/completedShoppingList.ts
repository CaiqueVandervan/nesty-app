export type BoughtProduct = {
    id: string
    name: string
    quantity: number
    unit: string
}

export type CompletedShoppingList = {
    id: string
    name: string
    completedAt: string
    shareWithFamily: boolean
    products: BoughtProduct[]
}
