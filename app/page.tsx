import Image from "next/image";
import Container from "./components/Container";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";

export default function Home() {
  return (
    <div className="flex flex-col items-center h-screen relative [background:radial-gradient(125%_100%_at_50%_0%,#FFF_6.32%,#E0F0FF_29.28%,#E7EFFD_68.68%,#FFF_100%)]">
      <div className="absolute inset-y-0 left-40 h-full w-px bg-gradient-to-b from-neutral-300/50 via-neutral-200 to-transparent pointer-events-none z-0" />
      <div className="absolute inset-y-0 right-40 h-full w-px bg-gradient-to-b from-neutral-300/50 via-neutral-200 to-transparent pointer-events-none z-0" />
      <Container>
        <Navbar />
        <Hero />
      </Container>
      <div className="relative w-full">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-neutral-300/50 via-neutral-200 to-transparent pointer-events-none z-10" />
        {/* <div className="max-w-6xl mx-auto p-4">
          <Image
            src="/hero-ui-v6.webp"
            alt="hero-banner"
            width={1000}
            height={1000}
            className="rounded-xl object-cover object-left-top w-full border-neutral-200 shadow-md mask-b-from-20 to-40%"
          />
        </div> */}
        <div className="relative">
          <Image
            src="/hero-ui-v6.webp"
            alt="hero-banner"
            width={1000}
            height={1000}
            className="rounded-xl w-full"
          />

          {/* Gradient overlay */}
          <div className="absolute inset-0 rounded-xl bg-gradient-to-b from-transparent to-black pointer-events-none" />
        </div>
      </div>
    </div>
  );
}
