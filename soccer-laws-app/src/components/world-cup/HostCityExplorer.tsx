'use client';

import { useMemo, useState } from 'react';
import { hostCities } from '@/data/worldCup';
import { WorldCupHostCity } from '@/types';

type CountryFilter = WorldCupHostCity['country'] | 'All';
type RegionFilter = WorldCupHostCity['region'] | 'All';

export function HostCityExplorer() {
  const [country, setCountry] = useState<CountryFilter>('All');
  const [region, setRegion] = useState<RegionFilter>('All');
  const [query, setQuery] = useState('');

  const visibleCities = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return hostCities.filter((city) => {
      const matchesCountry = country === 'All' || city.country === country;
      const matchesRegion = region === 'All' || city.region === region;
      const matchesQuery = normalized.length === 0
        || city.city.toLowerCase().includes(normalized)
        || city.venueLabel.toLowerCase().includes(normalized);
      return matchesCountry && matchesRegion && matchesQuery;
    });
  }, [country, query, region]);

  return (
    <section className="rounded-xl border border-slate-700 bg-slate-800 p-5">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h2 className="text-xl font-bold">Host City Explorer</h2>
          <p className="mt-1 text-sm text-slate-300">Filter cities by country, region, venue label, or tactical condition.</p>
        </div>
        <div className="grid gap-2 sm:grid-cols-3">
          <label className="text-xs font-semibold uppercase tracking-wide text-slate-400">
            Search
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              className="mt-1 w-full rounded-md border border-slate-600 bg-slate-950 px-3 py-2 text-sm text-slate-100 outline-none focus:border-sky-400"
              placeholder="Seattle, Mexico..."
            />
          </label>
          <label className="text-xs font-semibold uppercase tracking-wide text-slate-400">
            Country
            <select
              value={country}
              onChange={(event) => setCountry(event.target.value as CountryFilter)}
              className="mt-1 w-full rounded-md border border-slate-600 bg-slate-950 px-3 py-2 text-sm text-slate-100 outline-none focus:border-sky-400"
            >
              <option>All</option>
              <option>Canada</option>
              <option>Mexico</option>
              <option>United States</option>
            </select>
          </label>
          <label className="text-xs font-semibold uppercase tracking-wide text-slate-400">
            Region
            <select
              value={region}
              onChange={(event) => setRegion(event.target.value as RegionFilter)}
              className="mt-1 w-full rounded-md border border-slate-600 bg-slate-950 px-3 py-2 text-sm text-slate-100 outline-none focus:border-sky-400"
            >
              <option>All</option>
              <option>West</option>
              <option>Central</option>
              <option>East</option>
            </select>
          </label>
        </div>
      </div>

      <div className="mt-5 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {visibleCities.map((city) => (
          <article key={`${city.country}-${city.city}`} className="rounded-lg border border-slate-700 bg-slate-900 p-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="text-base font-bold text-slate-100">{city.city}</h3>
                <p className="mt-1 text-sm text-slate-400">{city.country} / {city.timeZone}</p>
              </div>
              <span className="rounded-full border border-sky-400/60 bg-sky-500/10 px-2 py-1 text-xs font-semibold text-sky-100">
                {city.region}
              </span>
            </div>
            <p className="mt-3 text-sm font-semibold text-slate-200">{city.venueLabel}</p>
            <p className="mt-2 text-sm leading-6 text-slate-300">{city.climateNote}</p>
            <p className="mt-2 text-sm leading-6 text-emerald-100">{city.tacticalTheme}</p>
            <p className="mt-2 text-xs leading-5 text-slate-400">{city.fanPlanningNote}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
