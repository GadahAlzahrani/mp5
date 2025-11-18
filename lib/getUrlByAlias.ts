import getCollection, {URL_COLLECTION} from "@/db";

export default async function getUrlByAlias(alias: string){
    const collection = await getCollection(URL_COLLECTION);

    return collection.findOne({alias});
}