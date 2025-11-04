import Link from "next/link";

export default function Footer() {
    return (
        <footer className={"mx-auto text-center m-2 p-2 bg-blue-50 w-3/4 text-fuchsia-950 border-2 rounded shadow-xl"}>
            <p>All rights reserved &#169; <Link href="/">Credits</Link></p>
        </footer>
    )
}