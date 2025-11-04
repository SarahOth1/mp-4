import getCategories from "@/lib/getCategories";
import {CategoryType} from "@/types/CategoryType";
import Link from "next/link";

export default async function Categories(){
    const  data = await getCategories();
    if (data.error) {
        return <h1 className="mx-auto m-10  p-5 bg-blue-50 w-1/2 text-xl font-serif text-fuchsia-950 shadow-xl"
        >{data.error}</h1>;
    }
    const categories = Array.isArray(data.categories) ? data.categories.flat() : [];
    return (
        <>
        <p className="mx-auto text-center m-10 border-2 p-5 bg-orange-50 w-1/2 text-xl font-serif text-fuchsia-950 rounded shadow-xl">Categories of EventBrite Events</p>
        <div className="mx-auto m-10 border-2 p-5 bg-blue-50 w-1/2 text-xl font-serif text-fuchsia-950 rounded shadow-xl">
                {/*<p>{formats}</p>*/}
                {
                    categories.map((category: CategoryType) =>
                        (<div key={category.id}>
                            <h1 className="m-5 text-center">{category.name}</h1>
                        </div> )
                    )
                }

            </div>
        </>
    );
}