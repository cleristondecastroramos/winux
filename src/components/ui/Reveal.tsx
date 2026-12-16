import type { ReactNode } from "react";

/**
 * Aparece suavemente ao entrar na tela. É só HTML + CSS: quem ativa é
 * o <RevealObserver/> (um único observador para a página inteira),
 * o que deixa a página bem mais leve que uma biblioteca de animação.
 * Sem JavaScript, o conteúdo aparece normalmente.
 */
export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  y?: number;
}) {
  return (
    <div data-reveal="" className={className} style={delay ? { transitionDelay: `${Math.round(delay * 1000)}ms` } : undefined}>
      {children}
    </div>
  );
}
