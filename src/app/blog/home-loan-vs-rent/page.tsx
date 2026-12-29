import type { Metadata } from "next";
import Link from "next/link";
import BlogRelatedLinks from "@/components/blog/BlogRelatedLinks";

export const metadata: Metadata = {
  title: "Home Loan Ya Rent — Kya Better Hai? | Capital Care Fintech",
  description: "Ghar kharidna ya rent par rehna? EMI vs rent, down payment aur long-term fayda simple Hinglish me samjhein.",
  alternates: { canonical: "https://www.capitalcarefintech.com/blog/home-loan-vs-rent" },
};

export default function Page() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-12">
      <h1 className="text-3xl font-bold">Home Loan Ya Rent — Kya Better Hai?</h1>
      <p className="mt-4">Har family ke mann me ye sawal aata hai — rent dete rahein ya home loan lekar apna ghar lein? Jawab aapki income, sheher me rukne ke plan aur savings par depend karta hai.</p>
      <h2 className="mt-8 text-2xl font-bold">EMI vs rent ka hisaab</h2>
      <p className="mt-2">Agar EMI rent ke aas-paas hai aur aap lambe samay ek hi jagah rehne wale hain, to ghar lena faydemand ho sakta hai. EMI se property aapki banti hai, rent se nahi.</p>
      <h2 className="mt-8 text-2xl font-bold">Down payment ready hai kya?</h2>
      <p className="mt-2">Home loan me aam taur par property value ka kuch hissa down payment dena padta hai. Uske upar registration aur stamp duty ka kharcha alag hota hai.</p>
      <h2 className="mt-8 text-2xl font-bold">Job stability dekhein</h2>
      <p className="mt-2">Home loan lambi commitment hai. Income stable ho aur emergency fund alag ho, tabhi bada loan lena samajhdari hai.</p>
      <h2 className="mt-8 text-2xl font-bold">Rent kab better hai?</h2>
      <p className="mt-2">Agar job ke kaaran sheher badalna pad sakta hai, ya down payment ready nahi hai, to kuch samay rent par rehkar savings badhana better ho sakta hai.</p>
      <h2 className="mt-8 text-2xl font-bold">Aksar puche jane wale sawal</h2>
      <h3 className="mt-4 text-lg font-semibold">Home loan kitne saal ke liye milta hai?</h3>
      <p className="mt-1">Aam taur par 15–30 saal tak ka tenure mil sakta hai, age aur income par depend karta hai.</p>
      <h3 className="mt-4 text-lg font-semibold">Kya EMI rent se zyada honi chahiye?</h3>
      <p className="mt-1">Zaroori nahi. EMI aapki monthly income ke hisaab se comfortable honi chahiye.</p>
      <p className="mt-8">Capital Care Fintech PAN India service deta hai. Apni zaroorat ke hisaab se sahi option samajhne ke liye dekhein: <Link className="underline" href="/loans/home-loan">Home Loan</Link>. Final approval aur rate bank/NBFC ke rules par depend karte hain — koi guaranteed approval ka dawa nahi kiya jata.</p>
      <a className="mt-6 inline-block rounded bg-emerald-600 px-5 py-3 font-semibold text-white" href="https://wa.me/919205559500">WhatsApp: 92055 59500</a>
      <BlogRelatedLinks links={[{ href: "/loans", label: "All Loans" }, { href: "/blog/home-loan-prepayment-kab-karein", label: "Home Loan Prepayment Kab Karein" }]} />
    </main>
  );
}
