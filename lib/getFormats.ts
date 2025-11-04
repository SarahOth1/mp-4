const API_KEY = process.env.EVENTBRIGHT_API_KEY;
export default async function getFormats() {
    try {
        const res = await fetch("https://www.eventbriteapi.com/v3/formats/",
            {
                headers: {
                    Authorization: `Bearer ${API_KEY}`
                }
            }
        )
        if (!res.ok) {throw new Error(`API request failed: ${res.status}`);}
        const data = await res.json();
        console.log(data);
        return data;
    }
    catch (err) {
        return {err: "Something went wrong. Please try again later"};
    }
}