/* Una cosa della pagina vola in un'icona della barra in alto: il voto in Appunti, la bustina nella sua.
   Restituisce la funzione che ferma tutto, per lo useEffect. */
export function flyTo(
  item: HTMLElement,
  target: Element,
  {
    delay = 0,
    duration = 1300,
    size,
    lift,
    onArrive,
  }: {
    delay?: number;
    duration?: number;
    /** Quanto è larga quando arriva, in px */
    size: number;
    /** Prima di partire: quanto si rimpicciolisce e si inclina */
    lift: { scale: number; rotate: number };
    /** L'icona fa un piccolo rimbalzo da sola */
    onArrive: () => void;
  },
) {
  const from = item.getBoundingClientRect();
  const to = target.getBoundingClientRect();
  // «Aa» ingrandisce la pagina con lo zoom: le distanze vanno riportate alla misura normale
  const zoom = from.width / item.offsetWidth || 1;
  const x = (to.left + to.width / 2 - from.left - from.width / 2) / zoom;
  const y = (to.top + to.height / 2 - from.top - from.height / 2) / zoom;
  const flight = item.animate(
    [
      { transform: "translate(0, 0) scale(1) rotate(0deg)", opacity: 1 },
      { transform: `translate(0, 12px) scale(${lift.scale}) rotate(${lift.rotate}deg)`, opacity: 1, offset: 0.3, easing: "cubic-bezier(0.5, 0, 0.3, 1)" },
      { transform: `translate(${x}px, ${y}px) scale(${size / item.offsetWidth}) rotate(8deg)`, opacity: 1 },
    ],
    { delay, duration, easing: "ease-out" },
  );
  flight.onfinish = () => {
    onArrive();
    target.animate([{ transform: "scale(1)" }, { transform: "scale(1.25)" }, { transform: "scale(1)" }], { duration: 350, easing: "ease-out" });
  };
  return () => flight.cancel();
}
