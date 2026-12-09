"use client"

import { createShoppingListFormSchema, CreateShoppingListFormSchema } from "@/schemas/pages/lista-de-compras/createShoppingListFormSchema"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import AddIcon from "@/components/icons/AddIcon"

const units = ["un", "kg", "g", "L", "ml", "pct", "cx"]

const mockProducts = [
    { name: "Arroz integral", quantity: 2, unit: "kg" },
    { name: "Banana prata", quantity: 12, unit: "un" },
    { name: "Peito de frango", quantity: 1, unit: "kg" },
    { name: "Leite integral", quantity: 6, unit: "L" },
    { name: "Detergente", quantity: 3, unit: "un" },
]

const fieldGroupClass = "flex flex-col gap-1"
const fieldClass = "h-12 w-full rounded-lg border border-[#E2D6C4] bg-white px-4 text-base outline-none md:h-10 md:text-sm 2xl:h-14 2xl:text-lg placeholder:text-[#B5A797] focus:border-[#395E52]"
const labelClass = "text-base font-semibold text-[#395E52] md:text-sm 2xl:text-md"
const errorSpanClass = "text-sm text-red-600"

export default function CreateShoppingListForm() {

    const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<CreateShoppingListFormSchema>({ resolver: zodResolver(createShoppingListFormSchema) })

    async function onSubmit(data: CreateShoppingListFormSchema) {
        console.log(data)
    }

    return (
        <form className="flex flex-col mt-6 w-full gap-3"
            onSubmit={handleSubmit(onSubmit)}>
            <div className="flex gap-4 md:grid md:grid-cols-[1fr_auto_auto] md:items-start md:gap-3 2xl:gap-6">
                <div className={fieldGroupClass}>
                    <label className={labelClass}>
                        Nome
                    </label>

                    <input className={fieldClass}
                        placeholder="Nome da Lista..."
                        {...register("name")} />

                    {errors.name && (
                        <span className={errorSpanClass}>{errors.name.message}</span>
                    )}
                </div>

                <div className={fieldGroupClass}>
                    <label className={labelClass}>
                        Data de compra limite
                    </label>

                    <input className={fieldClass}
                        placeholder="Ex: 25/11/2026"
                        {...register("buyingDateLimit")} />

                    {errors.buyingDateLimit && (
                        <span className={errorSpanClass}>{errors.buyingDateLimit.message}</span>
                    )}
                </div>

                <div className={fieldGroupClass}>
                    <label className={labelClass}>
                        Compartilhar com Família
                    </label>

                    <label className="flex h-12 cursor-pointer items-center justify-center md:h-10 2xl:h-14">
                        <input className="peer sr-only"
                            type="checkbox"
                            {...register("shareWithFamily")} />

                        <span className="relative h-6 w-11 rounded-full bg-[#E2D6C4] transition-colors after:absolute after:left-0.5 after:top-0.5 after:size-5 after:rounded-full after:bg-white after:shadow after:transition-transform peer-checked:bg-[#395E52] peer-checked:after:translate-x-5 peer-focus-visible:ring-2 peer-focus-visible:ring-[#395E52] peer-focus-visible:ring-offset-2" />
                    </label>
                </div>
            </div>

            <div className="flex flex-col gap-3 md:grid md:grid-cols-[0.5fr_1fr] 2xl:gap-4">
                <div className="flex flex-col gap-4 rounded-xl border border-[#E2D6C4] bg-white p-4 md:p-5">
                    <div>
                        <h2 className="text-lg font-bold text-[#395E52]">Adicionar produto</h2>
                        <p className="text-sm text-[#6B5A4A]">Monte sua lista item por item.</p>
                    </div>

                    <div className={fieldGroupClass}>
                        <label className={labelClass}>Produto</label>
                        <input className={fieldClass} placeholder="Ex: Arroz" />
                    </div>

                    <div className="grid grid-cols-[1fr_auto] gap-3">
                        <div className={fieldGroupClass}>
                            <span className={labelClass}>Quantidade</span>
                            <div className="flex h-12 items-center justify-between rounded-lg border border-[#E2D6C4] bg-white px-1 md:h-10 2xl:h-14">
                                <button type="button" className="grid size-9 cursor-pointer place-items-center rounded-md text-xl font-bold text-[#395E52] hover:bg-[#395E52]/10">
                                    −
                                </button>
                                <span className="font-bold text-[#395E52] tabular-nums">1</span>
                                <button type="button" className="grid size-9 cursor-pointer place-items-center rounded-md text-[#395E52] hover:bg-[#395E52]/10">
                                    <AddIcon className="size-4" />
                                </button>
                            </div>
                        </div>

                        <div className={fieldGroupClass}>
                            <label className={labelClass}>Unidade</label>
                            <select className={`${fieldClass} w-24 cursor-pointer`} defaultValue="un">
                                {units.map((u) => <option key={u} value={u}>{u}</option>)}
                            </select>
                        </div>
                    </div>

                    <button type="button" className="mt-auto flex h-11 cursor-pointer items-center justify-center gap-2 rounded-lg border-2 border-dashed border-[#395E52] font-bold text-[#395E52] transition-colors hover:bg-[#395E52] hover:text-white">
                        <AddIcon className="size-5" />
                        Adicionar
                    </button>
                </div>

                <div className="flex flex-col gap-4 rounded-xl border border-[#E2D6C4] bg-white p-4 md:p-5">
                    <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                            <h2 className="text-lg font-bold text-[#395E52]">Produtos</h2>
                        </div>
                        <button type="button" className="cursor-pointer text-sm font-semibold text-[#6B5A4A] hover:text-red-600 hover:underline">
                            Limpar tudo
                        </button>
                    </div>

                    <ul className="flex flex-col gap-2">
                        {mockProducts.map((product) => (
                            <li key={product.name}
                                className="flex items-center gap-3 rounded-lg border border-[#E2D6C4] bg-[#FBF8F2] py-2 pr-2 pl-3 transition-colors hover:border-[#395E52]/50">

                                <div className="flex min-w-0 flex-1 flex-col">
                                    <span className="truncate font-semibold text-[#2F2A24]">{product.name}</span>
                                </div>

                                <div className="flex items-center rounded-lg border border-[#E2D6C4] bg-white">
                                    <button type="button" className="grid size-8 cursor-pointer place-items-center rounded-l-lg font-bold text-[#395E52] hover:bg-[#395E52]/10">
                                        −
                                    </button>
                                    <span className="min-w-14 text-center text-sm font-bold text-[#395E52] tabular-nums">
                                        {product.quantity} <span className="font-medium text-[#6B5A4A]">{product.unit}</span>
                                    </span>
                                    <button type="button" aria-label={`Aumentar ${product.name}`}
                                        className="grid size-8 cursor-pointer place-items-center rounded-r-lg text-[#395E52] hover:bg-[#395E52]/10">
                                        <AddIcon className="size-3.5" />
                                    </button>
                                </div>

                                <button type="button" className="grid size-8 cursor-pointer place-items-center rounded-lg text-xl text-[#B5A797] hover:bg-red-50 hover:text-red-600">
                                    ×
                                </button>
                            </li>
                        ))}
                    </ul>

                    <div className="flex items-center justify-between gap-4 border-t border-[#E2D6C4] pt-4">
                        <p className="text-sm text-[#6B5A4A]">
                            <span className="font-bold text-[#395E52]">{mockProducts.length}</span> produtos na lista
                        </p>

                        <button className="h-12 rounded-lg bg-[#395E52] px-8 text-base cursor-pointer font-bold text-white md:h-10 md:text-sm 2xl:h-14 2xl:text-lg enabled:hover:bg-[#2E4C42] disabled:opacity-60"
                            type="submit"
                            disabled={isSubmitting}>
                            {isSubmitting ? "Criando..." : "Criar Lista"}
                        </button>
                    </div>
                </div>
            </div>
        </form>
    )
}