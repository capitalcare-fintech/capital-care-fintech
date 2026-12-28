import Link from "next/link";
import Image from "next/image";
import {
  FaEnvelope,
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaPhone,
  FaWhatsapp,
  FaYoutube,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import capitalCareLogo from "@/assets/logo/capitalCareLogo.jpeg";

export function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-200/80 bg-white/80">
      <div className="w-full px-4 pt-10 pb-2 md:px-8 lg:px-12">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-24">
          <div>
            <Image
              src={capitalCareLogo}
              alt="Capital Care Fintech logo"
              className="h-18 w-auto object-contain"
            />
            <div className="mt-8 space-y-2">
              <a
                href="tel:+91-9205559500"
                className="flex w-fit items-center gap-2.5 text-slate-700 hover:text-slate-900"
              >
                <FaPhone className="h-3.5 w-3.5" />
                <span className="text-sm leading-none font-semibold">
                  +91-9205559500
                </span>
              </a>
              <a
                href="https://wa.me/919205559500"
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-fit items-center gap-2.5 text-slate-700 hover:text-slate-900"
              >
                <FaWhatsapp className="h-3.5 w-3.5" />
                <span className="text-sm leading-none font-semibold">
                  Chat on WhatsApp
                </span>
              </a>
              <a
                href="mailto:capitalcaregroupfbd@gmail.com"
                className="flex w-fit items-center gap-2.5 text-slate-700 hover:text-slate-900"
              >
                <FaEnvelope className="h-3.5 w-3.5" />
                <span className="text-xs leading-none font-semibold sm:text-sm">
                  capitalcaregroupfbd@gmail.com
                </span>
              </a>
            </div>

            <div className="mt-12">
              <h4 className="text-sm font-semibold text-slate-900 sm:text-base">Follow Us On:</h4>
              <div className="mt-4 flex flex-wrap gap-3">
                <a
                  href="https://www.facebook.com/p/Capital-Care-Fintech-61598216068195/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Capital Care Fintech on Facebook"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-md bg-blue-600 text-white transition hover:brightness-110"
                >
                  <FaFacebookF className="h-5 w-5" />
                </a>
                <a
                  href="https://www.instagram.com/capitalcarefintech/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Capital Care Fintech on Instagram"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-md bg-linear-to-br from-yellow-400 via-pink-500 to-violet-600 text-white transition hover:brightness-110"
                >
                  <FaInstagram className="h-5 w-5" />
                </a>
                <a
                  href="https://x.com/care_capit25227"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="X"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-black text-white transition hover:brightness-110"
                >
                  <FaXTwitter className="h-6 w-6" />
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-sky-600 text-white transition hover:brightness-110"
                >
                  <FaLinkedinIn className="h-6 w-6" />
                </a>
                {/* <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-red-600 text-white transition hover:brightness-110"
                >
                  <FaYoutube className="h-6 w-6" />
                </a> */}
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-start pt-2 lg:items-start lg:pt-4">
            <h4 className="text-base font-bold text-slate-900 sm:text-lg">
              Contact Information
            </h4>
            <p className="mt-4 max-w-xl text-xs font-medium leading-relaxed text-slate-700 sm:text-sm">
              Capital Care Group,
              {/* Capital Care Fintech Private Limited, */}
              <br />
              TF-12, Third Floor Varun Tower Sector 20В,Mathura Road
              <br />
              Faridabad, Haryana.
            </p>
          </div>
        </div>

        <div className="mt-4 pt-4">
          <div className="flex flex-wrap items-center justify-center font-semibold gap-x-10 gap-y-2 text-center text-[11px] font-medium text-slate-500 sm:text-xs">
            <Link href="/partners" className="hover:text-slate-900">
              Our Partners
            </Link>
            <Link href="/about-us" className="hover:text-slate-900">
              About Us
            </Link>
            <Link href="/contact-us" className="hover:text-slate-900">
              Contact Us
            </Link>
            <Link href="/terms-and-conditions" className="hover:text-slate-800">
              Terms &amp; Conditions
            </Link>
            <Link href="/privacy-policy" className="hover:text-slate-800">
              Privacy Policy
            </Link>
            <Link href="/disclaimer" className="hover:text-slate-800">
              Disclaimer
            </Link>
          </div>
        </div>
        <div className="mt-3 border-t border-slate-200 pt-3 text-center text-[11px] font-medium text-slate-500 sm:text-xs">
        </div>
        <div>
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[11px] leading-relaxed text-slate-600 sm:max-w-4xl sm:text-xs">
              Disclaimer: Information on this website is for general informational and business purposes only. Quotations,
              approvals, policy issuance, and claim outcomes are subject to final verification and partner terms.
            </p>
            <Link
              href="/disclaimer"
              className="inline-flex w-fit items-center justify-center rounded-full border border-slate-300 bg-white px-4 py-1.5 text-[11px] font-semibold text-slate-700 transition hover:border-slate-800 hover:text-slate-900 sm:text-xs"
            >
              Read More
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

