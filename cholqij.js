// Shared calendar arithmetic for every page on this site.
// Correlation: GMT, 584283. All dates are civil calendar dates.
const Cholqij = (() => {
  const SIGNS = ["Imox","Iq'","Aq'ab'al","K'at","Kan","Kame","Kej","Q'anil","Toj","Tz'i'",
    "B'atz'","E","Aj","I'x","Tz'ikin","Ajmaq","No'j","Tijax","Kawoq","Ajpu"];
  const NUMBERS = ["","Jun","Kieb'","Oxib'","Kajib'","Job'","Waqib'","Wuqub'","Wajxaqib'",
    "B'elejeb'","Lajuj","Julajuj","Kab'lajuj","Oxlajuj"];
  // K'iche' month names from the 1722 calendar (Weeks, Sachse and Prager 2009).
  const MONTHS = ["Nab'e Mam","Ukab' Mam","Nab'e Likinka","Ukab' Likinka","Nab'e Pach","Ukab' Pach",
    "Tz'isi Laqam","Tz'ikin Q'ij","Kaqam","B'otam","Nab'e Si'j","Ukab' Si'j","Rox Si'j","Che'",
    "Tekexepoal","Tz'ib'a Pop","Saq","Ch'ab'","Tz'api Q'ij"];
  const mod = (n, m) => ((n % m) + m) % m;

  function jdn(y, m, d){
    const a = Math.floor((14 - m) / 12), yy = y + 4800 - a, mm = m + 12 * a - 3;
    return d + Math.floor((153 * mm + 2) / 5) + 365 * yy + Math.floor(yy / 4)
      - Math.floor(yy / 100) + Math.floor(yy / 400) - 32045;
  }
  const dayCount = date => jdn(date.getFullYear(), date.getMonth() + 1, date.getDate()) - 584283;
  const atCount = d => ({ number: mod(d + 3, 13) + 1, sign: mod(d + 19, 20) });

  function longCount(d){
    return [144000, 7200, 360, 20, 1].map(size => { const n = Math.floor(d / size); d -= n * size; return n; }).join('.');
  }

  function info(date){
    const d = dayCount(date);
    const day = atCount(d);
    // The highland year begins 40 days before the Classic 0 Pop, so it opens on the year bearer's day.
    const yearDay = mod(d + 388, 365);
    return {
      d, number: day.number, sign: day.sign,
      trecenaSign: atCount(d - (day.number - 1)).sign,
      yearDay, month: Math.floor(yearDay / 20), dayOfMonth: yearDay % 20,
      yearBearer: atCount(d - yearDay), longCount: longCount(d),
    };
  }
  const slug = name => name.toLowerCase().replace(/[^a-z]/g, '');
  return { SIGNS, NUMBERS, MONTHS, mod, info, atCount, slug };
})();
