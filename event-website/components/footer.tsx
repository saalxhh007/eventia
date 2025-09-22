import Link from "next/link"

export default function Footer() {
  return (
    <footer className="flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t border-custom-dark-teal bg-custom-light-cream text-foreground">
      <p className="text-xs text-foreground">
        &copy; {new Date().getFullYear()} Event Manager. All rights reserved.
      </p>
      <nav className="sm:ml-auto flex gap-4 sm:gap-6">
        <Link href="#" className="text-xs hover:underline underline-offset-4 text-foreground">
          Terms of Service
        </Link>
        <Link href="#" className="text-xs hover:underline underline-offset-4 text-foreground">
          Privacy
        </Link>
        <Link href="#" className="text-xs hover:underline underline-offset-4 text-foreground">
          About Us
        </Link>
      </nav>
    </footer>
  )
}
