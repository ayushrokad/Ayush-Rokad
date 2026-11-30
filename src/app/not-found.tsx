import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen max-w-[560px] mx-auto px-4 sm:px-5 flex flex-col justify-center">
      <p className="text-[13px] text-muted mb-2">404</p>
      <h1 className="text-[26px] font-semibold leading-[1.25] tracking-[-0.022em] text-ink mb-2">
        Page not found
      </h1>
      <p className="text-[15px] leading-[1.6] text-muted mb-6">
        The page you are looking for does not exist or has moved.
      </p>
      <div>
        <Link
          href="/"
          className="text-[15px] font-medium text-accent hover:underline underline-offset-4 transition-colors"
        >
          Back to overview
        </Link>
      </div>
    </div>
  );
}
