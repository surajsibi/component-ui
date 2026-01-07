import Link from "next/link";

export default function Navbar() {
  return (
    <header className="bg-gray-900 sticky top-0 z-50 w-full">
      <div className="px-6 flex  items-center justify-between gap-4">
        <div className=" flex items-center justify-center gap-6">
          <Link href="/" className="text-white font-bold py-4 text-2xl block">
            Arvasit
          </Link>
          <nav className="flex items-center justify-center w-full">
            <ul className="flex space-x-4 pt-1  font-medium text-white text-xl items-center justify-end w-full">
              <li className="">
                <Link className="" href="/about">
                  Docs
                </Link>
              </li>
              <li>
                <Link href="/contact">Components</Link>
              </li>
              <li>
                <Link href="/contact">About us</Link>
              </li>
              <li>
                <Link href="/contact">Blog</Link>
              </li>
            </ul>
          </nav>
        </div>
        <div className="flex justify-between items-center ">
          <button className="border border-gray-700 text-white font-bold w-full px-3 py-2 rounded-xl">
            Search documentation..
          </button>
        </div>
      </div>
    </header>
  );
}
