import type { ReactNode } from "react";
import { Logo } from "./Logo";

export function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col lg:flex-row">
      <aside className="relative flex w-full overflow-hidden bg-gradient-to-br from-brand-blue to-brand-blue-dark px-8 py-10 text-white lg:w-1/2 lg:px-14 lg:py-12">
        <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-white/10" />
        <div className="pointer-events-none absolute right-24 top-28 h-12 w-12 rounded-full bg-brand-red" />
        <div className="pointer-events-none absolute bottom-16 right-16 h-24 w-24 rotate-12 rounded-3xl bg-brand-yellow" />

        <div className="relative z-10 flex w-full flex-col justify-between">
          <Logo size="text-xl" />

          <div className="my-10 lg:my-0">
            <h1 className="font-display text-4xl font-extrabold leading-tight lg:text-5xl">
              Grow your career with
              <br />
              <span className="mt-2 inline-block bg-brand-purple px-2 py-0.5">
                HIRED EXPERTS
              </span>{" "}
              Team!
            </h1>
            <p className="mt-5 max-w-md text-sm text-white/80 lg:text-base">
              Empowering Businesses, Elevating Careers.
            </p>
          </div>

          <p className="text-xs text-white/60">© 2026 Hired Experts</p>
        </div>
      </aside>

      <main className="flex w-full items-center justify-center bg-neutral-50 px-6 py-12 lg:w-1/2">
        <div className="w-full max-w-md">{children}</div>
      </main>
    </div>
  );
}
