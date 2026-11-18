import type { ReactNode } from "react";

interface Props {
  title: string;
  subtitle: string;
  children: ReactNode;
  asideTitle?: string;
  asideText?: string;
}

/** Общая форма для входа, регистрации и восстановления пароля. */
export default function AuthShell({ title, subtitle, children }: Props) {
  return (
    <section className="flex min-h-[calc(100svh-205px)] items-center justify-center px-4 py-12">
      <div className="mat-raised reference-card w-full max-w-[600px] p-6 md:p-12">
        <h1 className="heading-4 text-ink">{title}</h1>
        <p className="body-3 mt-2 text-muted">{subtitle}</p>
        <div className="mt-8">{children}</div>
      </div>
    </section>
  );
}
