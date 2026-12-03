# TicketFinder — Dark Edition

Next.js 15, React, TypeScript. Prywatny projekt bez afiliacji. Ciemny motyw, animacje z obsługą prefers-reduced-motion, zapisane kierunki w localStorage.

## Uruchomienie
`npm install`, `npm run dev`. Na Vercel: Next.js, katalog zawierający package.json, domyślne polecenie build.

## Dane
Nie ma danych demonstracyjnych. Loty otwierają wyszukiwanie Google Flights (link tekstowy, interpretacja parametrów zależy od Google). Autobusy i kolej prowadzą do stron dostawców, bez pobierania cen. Karty kierunków są inspiracjami, nie okazjami. Wydarzenia i sport: adapter Ticketmaster Discovery API, kraj PL. W Vercel Settings > Environment Variables dodaj TICKETMASTER_API_KEY, następnie Redeploy. Klucza nie umieszczaj w GitHub. Ceny mogą być niedostępne, a ceny minimalne nie gwarantują dostępności. Integracja wymaga testu z rzeczywistym kluczem. Nie ma automatycznego agregatora okazji transportowych.

## Aktualizacja
Rozpakuj ZIP, skopiuj zawartość katalogu ticketfinder do katalogu projektu w GitHub, zastępując pliki. Usuń stary src/lib/providers/demo.ts. Vercel powinien automatycznie wdrożyć commit, jeśli integracja jest aktywna. Projekt nie jest zabezpieczony hasłem; noindex nie jest kontrolą dostępu. Sprawdź ustawienia ochrony wdrożenia w Vercel.

## Modern Dark update
Set SERPAPI_KEY in Vercel Production. Flight search uses one-way flights, airport IATA codes and a selected date; results are sorted by price. Provider requests are cached for 30 minutes where supported by Next.js. This is not a global deals scanner or a guaranteed hard quota. PKP, buses and GoGiga are not integrated in this version. No live API or production build was verified. Before public promotion implement durable rate limiting and verify provider terms.
