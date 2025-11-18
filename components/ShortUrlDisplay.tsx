"use client";

export default function ShortLinkDisplay({alias}:{ alias: string }) {

    const domian = window.location.origin

    return (
        <p className="mt-4 text-1xl font-semibold">
            Your shortened URL: <br/> <br/> {domian}/r/{alias}
        </p>
    );
}
