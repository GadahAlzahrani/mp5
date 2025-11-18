import ShortForm from "@/components/ShortForm";

export default function Home(){
  return (
      <div className="flex flex-col items-center justify-center">
        <h1 className="text-4xl font-bold mb-4 pt-8 pb-2 text-white">URL Shortener</h1>
          <p className="text-1xl font-bold mb-4 pb-7 text-white">Shorten your long URLs into compact, shareable links</p>
        <ShortForm />

      </div>
  )
}

