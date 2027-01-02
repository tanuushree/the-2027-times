import Image from "next/image";
import { SamplePage } from "./sample-page";
import desk from "./images/desk.jpg";
import paper from "./images/paper.jpg";

const paperBackground = { backgroundImage: `url(${paper.src})` };

export function Hero() {
  return (
    <section className="relative isolate bg-[#3a2a20] px-4 py-8 sm:px-[5%] sm:py-13 lg:pb-15">
      <Image
        src={desk}
        alt=""
        fill
        sizes="100vw"
        loading="eager"
        className="-z-10 object-cover"
      />

      {/* An open scrapbook: two pages side by side, stacked on small screens. */}
      <div className="mx-auto grid max-w-[1120px] rounded-xl bg-burgundy-deep p-1.5 shadow-[0_22px_44px_rgb(0_0_0/0.5)] sm:p-2.5 lg:grid-cols-2">
        <div
          className="relative rounded-t-lg bg-[#f4ecdb] bg-cover bg-center px-[7%] py-9 sm:px-[9%] sm:py-12 lg:min-h-[600px] lg:rounded-l-lg lg:rounded-r-xs"
          style={paperBackground}
        >
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-linear-to-t from-[rgb(70_45_25/0.34)] to-transparent lg:inset-y-0 lg:left-auto lg:h-auto lg:w-[70px] lg:bg-linear-to-l" />
          <div className="relative">
            <h1 className="font-serif text-[clamp(2.625rem,5vw,3.875rem)] leading-[1.04] text-balance">
              Every book leaves something behind.
            </h1>
            <p className="mt-5 mb-7 font-hand text-[2.0625rem] leading-[1.02] text-burgundy">
              A photo, three words, the song that was on. Paste it in before it
              fades.
            </p>

            {/* TODO: /make does not exist yet. It will be the page editor. */}
            <form action="/make">
              <label htmlFor="book" className="mb-2 block font-semibold">
                Which book is still with you?
              </label>
              <div className="flex flex-wrap gap-3">
                <input
                  id="book"
                  name="book"
                  type="text"
                  autoComplete="off"
                  placeholder="Title or author"
                  className="min-h-[50px] min-w-0 flex-[1_1_200px] rounded-[3px] border border-[#8a7767] bg-[#fffbf3] px-3.5 text-[1.0625rem] placeholder:text-[#75665b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-burgundy"
                />
                <button
                  type="submit"
                  className="relative min-h-[50px] flex-auto cursor-pointer rounded-[3px] bg-burgundy px-6 text-[1.0625rem] font-semibold text-[#fff9f0] transition-colors before:pointer-events-none before:absolute before:inset-1 before:rounded-[1px] before:border-2 before:border-dashed before:border-[#fff9f0]/55 hover:bg-burgundy-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-burgundy sm:flex-none"
                >
                  Make a page
                </button>
              </div>
            </form>
            <p className="mt-3 text-brown-soft">
              No account needed until you save.
            </p>
          </div>
        </div>

        <div
          className="relative grid place-items-center overflow-hidden rounded-b-lg bg-[#f4ecdb] bg-cover bg-center lg:min-h-[600px] lg:rounded-l-xs lg:rounded-r-lg"
          style={paperBackground}
        >
          <div className="pointer-events-none absolute inset-x-0 top-0 h-12 bg-linear-to-b from-[rgb(70_45_25/0.34)] to-transparent lg:inset-y-0 lg:right-auto lg:h-auto lg:w-[70px] lg:bg-linear-to-r" />
          <SamplePage />
        </div>
      </div>
    </section>
  );
}
