"use server";

import {UrlAlias} from "@/types/UrlAlias";
import getCollection, { URL_COLLECTION } from "@/db";

export default async function createShortUrl(alias:string, url: string): Promise<UrlAlias> {
    const collection = await getCollection(URL_COLLECTION);


    try {
        new URL(url);
    } catch {
        console.error("AAAAAA", url);
        throw new Error("Invalid URL");
    }

    if (await collection.findOne({alias})) {
        console.error("bbbbb", url);

        throw new Error("Alias already taken")
    }

    const result = await collection.insertOne({alias, url});

    return {
        id: result.insertedId.toString(),
        alias,
        url,

    }

}