
import { NextRequest, NextResponse } from 'next/server';

const BASE = 'https://pdp-api.plk-sa.pl/api/v1';

export async function GET(req: NextRequest) {
  const key = process.env.PKP_API_KEY;

  if (!key) {
    return NextResponse.json(
      { error: 'Brak konfiguracji PKP_API_KEY.' },
      { status: 503 }
    );
  }

  const params = req.nextUrl.searchParams;
  const search = params.get('search')?.trim() || '';
  const stations = params.get('stations') || '';
  const date = params.get('date') ||
    new Date().toISOString().slice(0, 10);

  const headers = {
    'X-API-Key': key,
    'Accept': 'application/json'
  };

  try {
    let url: string;

    if (search && search.length <= 100) {
      const q = new URLSearchParams({
        search,
        pageSize: '30'
      });

      url = `${BASE}/dictionaries/stations?${q}`;
    } else if (
      /^\d+(,\d+){0,9}$/.test(stations) &&
      /^\d{4}-\d{2}-\d{2}$/.test(date)
    ) {
      const q = new URLSearchParams({
        stations,
        dateFrom: date,
        dateTo: date
      });

      url = `${BASE}/schedules?${q}`;
    } else {
      return NextResponse.json(
        { error: 'Podaj nazwę lub identyfikatory stacji.' },
        { status: 400 }
      );
    }

    const response = await fetch(url, {
      headers,
      next: { revalidate: 1800 },
      signal: AbortSignal.timeout(20000)
    });

    if (response.status === 401 ||
        response.status === 403) {
      return NextResponse.json(
        { error: 'Klucz PKP jest nieaktywny lub nieprawidłowy.' },
        { status: 503 }
      );
    }

    if (response.status === 429) {
      return NextResponse.json(
        { error: 'Limit zapytań API PKP został wyczerpany.' },
        { status: 429 }
      );
    }

    if (!response.ok) {
      throw new Error('PKP API error');
    }

    const data = await response.json();

    return NextResponse.json({
      source: 'PKP Polskie Linie Kolejowe',
      checkedAt: new Date().toISOString(),
      data
    });

  } catch {
    return NextResponse.json(
      { error: 'Nie udało się pobrać danych kolejowych.' },
      { status: 502 }
    );
  }
}

