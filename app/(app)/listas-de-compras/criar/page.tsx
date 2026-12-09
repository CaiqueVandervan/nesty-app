import AddIcon from "@/components/icons/AddIcon";
import PageHeader from "@/components/pages/PageHeader";
import CreateShoppingListForm from "@/components/pages/lista-de-compras/CreateShoppingListForm";
import ListCount from "@/components/pages/lista-de-compras/ListCount";
import { getShoppingLists } from "@/services/shoppingLists";

export default async function CreateListPage() {

    const shoppingLists = await getShoppingLists()

    return (
        <div>
            <PageHeader
                title="Criar Lista de Compras"
                subTitle="Adicione mais Listas de Compras"
                icon={<AddIcon className="size-8 md:size-10" />}            >
                <ListCount shoppingLists={shoppingLists} />
            </PageHeader>

            <CreateShoppingListForm />
        </div>
    )
}