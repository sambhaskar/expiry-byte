export function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/918300587608?text=Hi%20Experibyte%2C%20I%27d%20like%20to%20know%20more."
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Experibyte on WhatsApp"
      title="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-[60] flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_8px_24px_rgba(0,0,0,0.28)] transition-transform duration-300 hover:scale-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#25D366] sm:bottom-7 sm:right-7 sm:h-16 sm:w-16"
    >
      <span aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-full bg-[#25D366] opacity-40 motion-safe:animate-ping" />
      <svg viewBox="0 0 32 32" aria-hidden="true" className="relative h-8 w-8 sm:h-9 sm:w-9" fill="currentColor">
        <path d="M16.04 3C9.4 3 4 8.38 4 15c0 2.37.7 4.58 1.9 6.44L4 29l7.76-1.86A12.04 12.04 0 0 0 16.04 28C22.68 28 28 22.62 28 16S22.68 3 16.04 3Zm0 21.9c-1.9 0-3.67-.54-5.17-1.47l-.37-.22-4.6 1.1 1.14-4.46-.24-.38A9.84 9.84 0 0 1 6.2 15c0-5.43 4.4-9.84 9.84-9.84 5.43 0 9.84 4.4 9.84 9.84 0 5.43-4.4 9.9-9.84 9.9Zm5.4-7.4c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.65.07-.3-.15-1.25-.46-2.38-1.47-.88-.79-1.47-1.76-1.64-2.06-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.2 5.08 4.5.71.3 1.26.49 1.7.63.71.23 1.36.2 1.87.12.57-.08 1.75-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35Z" />
      </svg>
    </a>
  )
}
