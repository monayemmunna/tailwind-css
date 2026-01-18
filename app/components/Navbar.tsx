import Image from "next/image";
import Link from "next/link";

const Navbar = () => {
  const navLinks = [
    {
      title: "Guide",
      href: "/guide",
    },
    {
      title: "Pricing",
      href: "/pricing",
    },
    {
      title: "Login",
      href: "/login",
    },
  ];
  return (
    <div className="flex items-center justify-between py-4 px-4">
      <Link href="/">
        <Image
          src="/finta-logo-light.svg"
          alt="Logo"
          width={50}
          height={50}
          draggable={false}
          loading="lazy"
        />
      </Link>
      <div className="flex items-center gap-8">
        {navLinks.map((link) => (
          <Link
            key={link.title}
            href={link.href}
            className="text-black font-medium hover:text-neutral-600 transition duration-200"
          >
            {link.title}
          </Link>
        ))}
        <button className="bg-[#2362C8] px-4 py-2 rounded-lg text-white font-bold text-shadow-lg tracking-wide shadow-lg cursor-pointer hover:bg-[#1E519C] transition duration-200">
          Start Free Trial
        </button>
      </div>
    </div>
  );
};

export default Navbar;
