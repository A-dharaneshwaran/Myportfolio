import portraitImg from '../../pic.jpeg'

export default function Hero() {
  return (
    <section
      id="home"
      aria-label="Editorial Hero"
      className="relative flex min-h-[calc(100svh-3.5rem)] w-full items-end justify-center overflow-hidden bg-[var(--bg-primary)] px-5 pt-8 pb-0 sm:px-8 md:h-[calc(100svh-3.5rem)] md:pt-0"
    >
      {/* Very subtle thin grid lines across the entire hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(0,0,0,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.035)_1px,transparent_1px)] bg-[size:64px_64px]"
      />

      <div className="relative mx-auto flex h-full w-full max-w-6xl flex-col items-center justify-end md:block">
        {/* Left-side bold black typography */}
        <div className="z-10 mb-4 w-full text-left md:pointer-events-none md:absolute md:top-[44%] md:left-0 md:mb-0 md:w-auto md:-translate-y-1/2">
          <h1 className="font-display text-3xl font-bold leading-[1.04] tracking-tight text-[var(--text-primary)] sm:text-4xl lg:text-5xl xl:text-[3.25rem]">
            If your design
            <br />
            doesn&apos;t tell
            <br />
            a story,
          </h1>
        </div>

        {/* Central dominant portrait — anchored to bottom edge */}
        <div className="relative flex w-full items-end justify-center md:h-full">
          <img
            src={portraitImg}
            alt="Dharaneshwaran portrait"
            className="h-[62svh] w-auto max-w-full object-contain object-bottom mix-blend-multiply sm:h-[72svh] md:h-[88svh]"
          />
        </div>

        {/* Right-side heavy geometric display typography */}
        <div className="z-10 my-4 w-full text-right md:pointer-events-none md:absolute md:top-[52%] md:right-0 md:my-0 md:w-auto md:-translate-y-1/2">
          <p className="font-display text-4xl font-bold uppercase leading-[1.0] tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-6xl xl:text-[4rem]">
            who will
            <br />
            listen?
          </p>
        </div>
      </div>
    </section>
  )
}
