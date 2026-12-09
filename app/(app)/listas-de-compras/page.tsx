import PageHeader from "@/components/pages/PageHeader";
import CartIcon from "@/components/icons/CartIcon";
import AddShoppingListButton from "@/components/pages/lista-de-compras/AddShoppingListButton";
import ListCount from "@/components/pages/lista-de-compras/ListCount";
import ListOfShoppingList from "@/components/pages/lista-de-compras/ListOfShoppingList";
import { getShoppingLists } from "@/services/shoppingLists";

export default async function ShoppingListPage() {

    const shoppingLists = await getShoppingLists()

    return (
        <section className="flex flex-1 flex-col w-full h-full">
            <PageHeader
                title="Listas de Compras"
                subTitle="Organize suas compras em família"
                icon={<CartIcon className="size-8 md:size-10" />}
                actionElement={<AddShoppingListButton />}
            >
                <ListCount shoppingLists={shoppingLists} />

            </PageHeader>

            <ListOfShoppingList shoppingLists={shoppingLists} />
        </section>
    )
}
