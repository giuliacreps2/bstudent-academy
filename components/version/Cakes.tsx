/* Versione 3d: le due torte del pop-up «Meglio brutta che a metà» (disegni del mockup 12-Versione-3d-Torte) */

export function CakeWhole() {
  return (
    <svg role="img" aria-label="Torta storta ma intera" viewBox="0 0 160 150" width="136" height="128" className="block shrink-0">
      <ellipse cx="80" cy="134" rx="72" ry="9" fill="#CFC4E6" />
      <path d="M22 130l4-42q56-9 110 3l2 39q-58 8-116 0z" fill="#8A5637" />
      <path d="M38 90l7-36q38-9 72 5l3 33q-42 6-82-2z" fill="#9C6644" />
      <path d="M43 62l2-12q38-12 73 6l2 17q-5 12-11 1-6 17-14 0-7 9-13-1-8 19-15-1-8 8-13-1-6 9-11-9z" fill="#F0B4D0" />
      <path d="M25 98l1-12q8-5 14-3 40 9 80 5 10-2 16 3l1 10q-7 12-14 1-8 15-17 1-9 10-17 0-10 17-19 0-9 9-16-1-9 14-16-1-7 8-13-3z" fill="#F8E4EE" />
      <g transform="translate(66 49) rotate(-14)">
        <rect x="-3" y="-24" width="6" height="24" rx="2" fill="#BFE6F7" />
        <path d="M0-40c6 7 5 13 0 13s-6-6 0-13z" fill="#F7E9A9" />
      </g>
      <g transform="translate(96 52) rotate(17)">
        <rect x="-3" y="-24" width="6" height="24" rx="2" fill="#BFE6F7" />
        <path d="M0-40c6 7 5 13 0 13s-6-6 0-13z" fill="#F7E9A9" />
      </g>
    </svg>
  );
}

export function CakeHalf() {
  return (
    <svg role="img" aria-label="Torta lasciata a metà" viewBox="0 0 160 150" width="136" height="128" className="block shrink-0">
      <ellipse cx="80" cy="134" rx="72" ry="9" fill="#CFC4E6" />
      <path d="M40 86V50h80v36M80 50V26" fill="none" stroke="#A9B3E0" strokeWidth="2.5" strokeDasharray="6 6" strokeLinecap="round" />
      <path d="M24 130V90h112v40q-56 7-112 0z" fill="#9C6644" />
      <path d="M24 90h58v12q-5 9-11 0-6 11-13 0-6 9-12 0-6 10-12 0-5 7-10 0z" fill="#F8E4EE" />
    </svg>
  );
}
