
import Link from "next/link";

export default function Header(){
    return(
        <header>
            <h1 className={"mx-auto text-center m-5 p-5 bg-blue-50 w-1/2 text-2xl font-bold text-fuchsia-950 border-2 rounded shadow-xl"}>EventBrite Events Information</h1>
            <nav className={"flex justify-center "}>
                <Link href="/" className={"hover:underline text-center m-2 p-2 bg-orange-50 w-1/8 text-fuchsia-950 border-2 rounded shadow-xl"}>HOME</Link>
                <Link href="/categories" className={"hover:underline text-center m-2 p-2 bg-orange-50 w-1/8 text-fuchsia-950 border-2 rounded shadow-xl"}>CATEGORIES</Link>
                <Link href="/formats" className={"hover:underline text-center m-2 p-2 bg-orange-50 w-1/8 text-fuchsia-950 border-2 rounded shadow-xl"}>FORMATS</Link>
            </nav>
        </header>
    )
}