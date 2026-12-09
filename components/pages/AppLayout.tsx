import Header from "./header/Header"
import SideBar from "./sidebar/SideBar"
import Image from "next/image"

interface AppLayoutProps {
    children: React.ReactNode
}

export default function AppLayout({ children }: AppLayoutProps) {

    return (
        <div className="flex flex-1">
            <div className="hidden md:block">
                <SideBar />
            </div>

            <div className="relative flex flex-col flex-1 bg-[#FBF8F2] md:bg-transparent">
                <Image
                    src="/fundo.png"
                    alt=""
                    fill
                    priority
                    className="object-cover -z-10 hidden md:block"
                />

                <Header />
                <main className="flex flex-col overflow-y-auto flex-1 px-4">
                    {children}
                </main>
            </div>
        </div >

    )
}