import { redirect } from "next/navigation";
import getUrlByAlias from "@/lib/getUrlByAlias";

export default async function RedirectPage({params}: {params:Promise<{alias: string}> }) {
    const { alias } = await params;

    let record = null;

    try {
        record = await getUrlByAlias(alias);
    } catch (err) {
        console.log("this error occured", err);
        redirect("/");
    }

    if (!record){
        redirect("/")
    }

    redirect (record.url)
}