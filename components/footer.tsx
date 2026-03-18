export default function Footer() {
  return (
    <footer className="border-t border-gray-100 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 sm:flex-row">
        <p className="text-sm text-gray-400">
          &copy; {new Date().getFullYear()} Syamantic. All rights reserved.
        </p>
        <div className="flex gap-6">
          <a href="#" className="text-sm text-gray-400 transition-colors hover:text-gray-600">
            Privacy
          </a>
          <a href="#" className="text-sm text-gray-400 transition-colors hover:text-gray-600">
            Terms
          </a>
          <a href="mailto:contact@syamantic.com" className="text-sm text-gray-400 transition-colors hover:text-gray-600">
            Contact
          </a>
        </div>
      </div>
    </footer>
  );
}
