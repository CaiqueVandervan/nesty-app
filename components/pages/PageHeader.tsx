interface PageHeaderProps {
    title: string
    subTitle?: string
    icon?: React.ReactNode
    children?: React.ReactNode
    actionElement?: React.ReactNode
}

export default function PageHeader({ title, subTitle, icon, children, actionElement }: PageHeaderProps) {
    return (
        <header className="relative flex flex-col md:grid md:grid-cols-3 gap-5 overflow-hidden rounded-2xl bg-linear-to-r from-[#2B4A40] via-[#4F7A68] to-[#2B4A40] p-5 shadow-md sm:p-8 md:flex-row md:items-center md:p-8">

            <span className="pointer-events-none absolute top-2 right-50 size-6 rounded-full border-2 border-white/10" />
            <span className="pointer-events-none absolute -right-10 -top-16 size-48 rounded-full bg-white/5" />
            <span className="pointer-events-none absolute -bottom-20 right-32 size-40 rounded-full bg-[#72957A]/30" />
            <span className="pointer-events-none absolute bottom-4 right-10 size-6 rounded-full border-2 border-white/10" />

            <div className="relative flex items-center gap-3 md:gap-4">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-[#FBF8F2] text-[#395E52] shadow-sm md:size-20 md:rounded-2xl">
                    {icon}
                </span>

                <hgroup className="flex flex-col gap-1">
                    <h1 className="text-xl font-bold leading-tight text-white md:text-3xl">
                        {title}
                    </h1>

                    <span className="h-1 w-12 rounded-full bg-[#72957A]" />

                    <p className="text-sm text-[#E2D6C4] md:text-base">
                        {subTitle}
                    </p>
                </hgroup>
            </div>

            <div className="flex gap-2 md:shrink-0 justify-center">
                {children}
            </div>

            <div className="flex justify-end">
                {actionElement}
            </div>
        </header>
    )
}
