import Link from "next/link";
export const metadata = {title:"Preview information"};
export default function Information(){
  return <main className="mx-auto max-w-3xl px-6 py-32 text-lg leading-8">
    <p className="mb-5 text-sm uppercase tracking-widest">Personal test website</p>
    <h1>Privacy, cookies &amp; terms</h1>
    <h2 className="mt-10 text-2xl font-bold">Enquiries</h2>
    <p>This preview does not submit enquiry or booking forms. Use sample details only. Phone, email and external links may still reach real people.</p>
    <h2 className="mt-8 text-2xl font-bold">External services</h2>
    <p>Hosting, maps, photography and embedded video services may receive browser information when their content loads. External websites have their own privacy and cookie settings.</p>
    <h2 className="mt-8 text-2xl font-bold">Visiting and booking</h2>
    <p>Prices, programmes and designs are for review. This preview does not confirm availability or create a reservation. Request current written details and approved policies from CHP before making arrangements.</p>
    <Link className="chp-action mt-8" href="/contact">Contact details</Link>
  </main>
}