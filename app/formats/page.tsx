import {FormatType} from "@/types/FormatType";
import Link from "next/link";

import getFormats from "@/lib/getFormats";

export default async function Formats() {
    const data = await getFormats();
    if (data.error) {
        return <h1 className="mx-auto m-10  p-5 bg-blue-50 w-1/2 text-xl font-serif text-fuchsia-950 shadow-xl"
        >{data.error}</h1>;
    }
    const formats = Array.isArray(data.formats) ? data.formats.flat() : [];
    return(
        <>
            <p className="mx-auto text-center m-10 border-2 p-5 bg-orange-50 w-1/2 text-xl font-serif text-fuchsia-950 rounded shadow-xl">Formats of EventBrite Events</p>
            <div className="mx-auto m-10 border-2 p-5 bg-blue-50 w-1/2 text-xl font-serif text-fuchsia-950 rounded shadow-xl">
                {
                    formats.map((category: FormatType) =>
                        (<div key={category.id}>
                            <h1 className="m-5 text-center">{category.name}</h1>
                        </div> )
                    )
                }

            </div>
        </>

    )
}