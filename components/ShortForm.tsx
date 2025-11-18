"use client"

import createShortUrl from "@/lib/createShortUrl";
import {useState} from "react";
import ShortLinkDisplay from "@/components/ShortUrlDisplay";


export default function ShortForm (){
    const [url, setUrl] = useState("");
    const [alias, setAlias] = useState("");
    const [shortUrl, setShortUrl] = useState<string|null>(null);
    const [error, setError] = useState<string|null>(null);

    async function submit (event: any) {
        event.preventDefault();
        setError(null);
        setShortUrl(null);

        try {
            const result = await createShortUrl(alias, url)
            setShortUrl(`/r/${result.alias}`);
        }


        catch(err: any) {
            setError("An error occurred, either invalid URL or already taken alias");
        }
    }

    return (
        <form onSubmit={submit} className="flex flex-col gap-3 p-6 border w-150 text-center rounded-4xl bg-blue-400">
            <h1 className="mr-2 text-1xl font-bold">Add URL here:</h1>
            <input value={url} className="border rounded-xl px-2 p-3 m-2 bg-blue-200" onChange={event => setUrl(event.target.value)}/>
            <br/>
            <h1 className="mr-2 text-1xl font-bold">Alias:</h1>
            <input value={alias} className="border rounded-xl px-2 p-3 m-2 bg-blue-200"  onChange={event => setAlias(event.target.value)}/><br/>
            <button type="submit" className="bg-red-50 border px-2 py-1 text-lg font-bold self-center w-24"> Shorten</button>
            <p>{error}</p>
            {shortUrl && !error && <ShortLinkDisplay alias={alias} />}

        </form>
    )

}