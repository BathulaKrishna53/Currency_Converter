/* =========================================================
   Global Currency Converter — script.js
   API: open.er-api.com (free, no key, CORS-friendly)
   ========================================================= */

/* ── 196 Currencies ── */
const CURRENCIES = [
  { code: "AED", name: "UAE Dirham",                      flag: "🇦🇪" },
  { code: "AFN", name: "Afghan Afghani",                  flag: "🇦🇫" },
  { code: "ALL", name: "Albanian Lek",                    flag: "🇦🇱" },
  { code: "AMD", name: "Armenian Dram",                   flag: "🇦🇲" },
  { code: "ANG", name: "Netherlands Antillean Guilder",   flag: "🇳🇱" },
  { code: "AOA", name: "Angolan Kwanza",                  flag: "🇦🇴" },
  { code: "ARS", name: "Argentine Peso",                  flag: "🇦🇷" },
  { code: "AUD", name: "Australian Dollar",               flag: "🇦🇺" },
  { code: "AWG", name: "Aruban Florin",                   flag: "🇦🇼" },
  { code: "AZN", name: "Azerbaijani Manat",               flag: "🇦🇿" },
  { code: "BAM", name: "Bosnian Mark",                    flag: "🇧🇦" },
  { code: "BBD", name: "Barbadian Dollar",                flag: "🇧🇧" },
  { code: "BDT", name: "Bangladeshi Taka",                flag: "🇧🇩" },
  { code: "BGN", name: "Bulgarian Lev",                   flag: "🇧🇬" },
  { code: "BHD", name: "Bahraini Dinar",                  flag: "🇧🇭" },
  { code: "BIF", name: "Burundian Franc",                 flag: "🇧🇮" },
  { code: "BMD", name: "Bermudan Dollar",                 flag: "🇧🇲" },
  { code: "BND", name: "Brunei Dollar",                   flag: "🇧🇳" },
  { code: "BOB", name: "Bolivian Boliviano",              flag: "🇧🇴" },
  { code: "BRL", name: "Brazilian Real",                  flag: "🇧🇷" },
  { code: "BSD", name: "Bahamian Dollar",                 flag: "🇧🇸" },
  { code: "BTN", name: "Bhutanese Ngultrum",              flag: "🇧🇹" },
  { code: "BWP", name: "Botswanan Pula",                  flag: "🇧🇼" },
  { code: "BYN", name: "Belarusian Ruble",                flag: "🇧🇾" },
  { code: "BZD", name: "Belize Dollar",                   flag: "🇧🇿" },
  { code: "CAD", name: "Canadian Dollar",                 flag: "🇨🇦" },
  { code: "CDF", name: "Congolese Franc",                 flag: "🇨🇩" },
  { code: "CHF", name: "Swiss Franc",                     flag: "🇨🇭" },
  { code: "CLP", name: "Chilean Peso",                    flag: "🇨🇱" },
  { code: "CNY", name: "Chinese Yuan",                    flag: "🇨🇳" },
  { code: "COP", name: "Colombian Peso",                  flag: "🇨🇴" },
  { code: "CRC", name: "Costa Rican Colón",               flag: "🇨🇷" },
  { code: "CUP", name: "Cuban Peso",                      flag: "🇨🇺" },
  { code: "CVE", name: "Cape Verdean Escudo",             flag: "🇨🇻" },
  { code: "CZK", name: "Czech Koruna",                    flag: "🇨🇿" },
  { code: "DJF", name: "Djiboutian Franc",                flag: "🇩🇯" },
  { code: "DKK", name: "Danish Krone",                    flag: "🇩🇰" },
  { code: "DOP", name: "Dominican Peso",                  flag: "🇩🇴" },
  { code: "DZD", name: "Algerian Dinar",                  flag: "🇩🇿" },
  { code: "EGP", name: "Egyptian Pound",                  flag: "🇪🇬" },
  { code: "ERN", name: "Eritrean Nakfa",                  flag: "🇪🇷" },
  { code: "ETB", name: "Ethiopian Birr",                  flag: "🇪🇹" },
  { code: "EUR", name: "Euro",                            flag: "🇪🇺" },
  { code: "FJD", name: "Fijian Dollar",                   flag: "🇫🇯" },
  { code: "FKP", name: "Falkland Islands Pound",          flag: "🇫🇰" },
  { code: "GBP", name: "British Pound",                   flag: "🇬🇧" },
  { code: "GEL", name: "Georgian Lari",                   flag: "🇬🇪" },
  { code: "GHS", name: "Ghanaian Cedi",                   flag: "🇬🇭" },
  { code: "GIP", name: "Gibraltar Pound",                 flag: "🇬🇮" },
  { code: "GMD", name: "Gambian Dalasi",                  flag: "🇬🇲" },
  { code: "GNF", name: "Guinean Franc",                   flag: "🇬🇳" },
  { code: "GTQ", name: "Guatemalan Quetzal",              flag: "🇬🇹" },
  { code: "GYD", name: "Guyanaese Dollar",                flag: "🇬🇾" },
  { code: "HKD", name: "Hong Kong Dollar",                flag: "🇭🇰" },
  { code: "HNL", name: "Honduran Lempira",                flag: "🇭🇳" },
  { code: "HRK", name: "Croatian Kuna",                   flag: "🇭🇷" },
  { code: "HTG", name: "Haitian Gourde",                  flag: "🇭🇹" },
  { code: "HUF", name: "Hungarian Forint",                flag: "🇭🇺" },
  { code: "IDR", name: "Indonesian Rupiah",               flag: "🇮🇩" },
  { code: "ILS", name: "Israeli New Shekel",              flag: "🇮🇱" },
  { code: "INR", name: "Indian Rupee",                    flag: "🇮🇳" },
  { code: "IQD", name: "Iraqi Dinar",                     flag: "🇮🇶" },
  { code: "IRR", name: "Iranian Rial",                    flag: "🇮🇷" },
  { code: "ISK", name: "Icelandic Króna",                 flag: "🇮🇸" },
  { code: "JMD", name: "Jamaican Dollar",                 flag: "🇯🇲" },
  { code: "JOD", name: "Jordanian Dinar",                 flag: "🇯🇴" },
  { code: "JPY", name: "Japanese Yen",                    flag: "🇯🇵" },
  { code: "KES", name: "Kenyan Shilling",                 flag: "🇰🇪" },
  { code: "KGS", name: "Kyrgystani Som",                  flag: "🇰🇬" },
  { code: "KHR", name: "Cambodian Riel",                  flag: "🇰🇭" },
  { code: "KMF", name: "Comorian Franc",                  flag: "🇰🇲" },
  { code: "KPW", name: "North Korean Won",                flag: "🇰🇵" },
  { code: "KRW", name: "South Korean Won",                flag: "🇰🇷" },
  { code: "KWD", name: "Kuwaiti Dinar",                   flag: "🇰🇼" },
  { code: "KYD", name: "Cayman Islands Dollar",           flag: "🇰🇾" },
  { code: "KZT", name: "Kazakhstani Tenge",               flag: "🇰🇿" },
  { code: "LAK", name: "Laotian Kip",                     flag: "🇱🇦" },
  { code: "LBP", name: "Lebanese Pound",                  flag: "🇱🇧" },
  { code: "LKR", name: "Sri Lankan Rupee",                flag: "🇱🇰" },
  { code: "LRD", name: "Liberian Dollar",                 flag: "🇱🇷" },
  { code: "LSL", name: "Lesotho Loti",                    flag: "🇱🇸" },
  { code: "LYD", name: "Libyan Dinar",                    flag: "🇱🇾" },
  { code: "MAD", name: "Moroccan Dirham",                 flag: "🇲🇦" },
  { code: "MDL", name: "Moldovan Leu",                    flag: "🇲🇩" },
  { code: "MGA", name: "Malagasy Ariary",                 flag: "🇲🇬" },
  { code: "MKD", name: "Macedonian Denar",                flag: "🇲🇰" },
  { code: "MMK", name: "Myanmar Kyat",                    flag: "🇲🇲" },
  { code: "MNT", name: "Mongolian Tugrik",                flag: "🇲🇳" },
  { code: "MOP", name: "Macanese Pataca",                 flag: "🇲🇴" },
  { code: "MRU", name: "Mauritanian Ouguiya",             flag: "🇲🇷" },
  { code: "MUR", name: "Mauritian Rupee",                 flag: "🇲🇺" },
  { code: "MVR", name: "Maldivian Rufiyaa",               flag: "🇲🇻" },
  { code: "MWK", name: "Malawian Kwacha",                 flag: "🇲🇼" },
  { code: "MXN", name: "Mexican Peso",                    flag: "🇲🇽" },
  { code: "MYR", name: "Malaysian Ringgit",               flag: "🇲🇾" },
  { code: "MZN", name: "Mozambican Metical",              flag: "🇲🇿" },
  { code: "NAD", name: "Namibian Dollar",                 flag: "🇳🇦" },
  { code: "NGN", name: "Nigerian Naira",                  flag: "🇳🇬" },
  { code: "NIO", name: "Nicaraguan Córdoba",              flag: "🇳🇮" },
  { code: "NOK", name: "Norwegian Krone",                 flag: "🇳🇴" },
  { code: "NPR", name: "Nepalese Rupee",                  flag: "🇳🇵" },
  { code: "NZD", name: "New Zealand Dollar",              flag: "🇳🇿" },
  { code: "OMR", name: "Omani Rial",                      flag: "🇴🇲" },
  { code: "PAB", name: "Panamanian Balboa",               flag: "🇵🇦" },
  { code: "PEN", name: "Peruvian Sol",                    flag: "🇵🇪" },
  { code: "PGK", name: "Papua New Guinean Kina",          flag: "🇵🇬" },
  { code: "PHP", name: "Philippine Peso",                 flag: "🇵🇭" },
  { code: "PKR", name: "Pakistani Rupee",                 flag: "🇵🇰" },
  { code: "PLN", name: "Polish Zloty",                    flag: "🇵🇱" },
  { code: "PYG", name: "Paraguayan Guarani",              flag: "🇵🇾" },
  { code: "QAR", name: "Qatari Rial",                     flag: "🇶🇦" },
  { code: "RON", name: "Romanian Leu",                    flag: "🇷🇴" },
  { code: "RSD", name: "Serbian Dinar",                   flag: "🇷🇸" },
  { code: "RUB", name: "Russian Ruble",                   flag: "🇷🇺" },
  { code: "RWF", name: "Rwandan Franc",                   flag: "🇷🇼" },
  { code: "SAR", name: "Saudi Riyal",                     flag: "🇸🇦" },
  { code: "SBD", name: "Solomon Islands Dollar",          flag: "🇸🇧" },
  { code: "SCR", name: "Seychellois Rupee",               flag: "🇸🇨" },
  { code: "SDG", name: "Sudanese Pound",                  flag: "🇸🇩" },
  { code: "SEK", name: "Swedish Krona",                   flag: "🇸🇪" },
  { code: "SGD", name: "Singapore Dollar",                flag: "🇸🇬" },
  { code: "SHP", name: "Saint Helena Pound",              flag: "🇸🇭" },
  { code: "SLL", name: "Sierra Leonean Leone",            flag: "🇸🇱" },
  { code: "SOS", name: "Somali Shilling",                 flag: "🇸🇴" },
  { code: "SRD", name: "Surinamese Dollar",               flag: "🇸🇷" },
  { code: "STN", name: "São Tomé Dobra",                  flag: "🇸🇹" },
  { code: "SVC", name: "Salvadoran Colón",                flag: "🇸🇻" },
  { code: "SYP", name: "Syrian Pound",                    flag: "🇸🇾" },
  { code: "SZL", name: "Swazi Lilangeni",                 flag: "🇸🇿" },
  { code: "THB", name: "Thai Baht",                       flag: "🇹🇭" },
  { code: "TJS", name: "Tajikistani Somoni",              flag: "🇹🇯" },
  { code: "TMT", name: "Turkmenistani Manat",             flag: "🇹🇲" },
  { code: "TND", name: "Tunisian Dinar",                  flag: "🇹🇳" },
  { code: "TOP", name: "Tongan Paʻanga",                  flag: "🇹🇴" },
  { code: "TRY", name: "Turkish Lira",                    flag: "🇹🇷" },
  { code: "TTD", name: "Trinidad & Tobago Dollar",        flag: "🇹🇹" },
  { code: "TWD", name: "New Taiwan Dollar",               flag: "🇹🇼" },
  { code: "TZS", name: "Tanzanian Shilling",              flag: "🇹🇿" },
  { code: "UAH", name: "Ukrainian Hryvnia",               flag: "🇺🇦" },
  { code: "UGX", name: "Ugandan Shilling",                flag: "🇺🇬" },
  { code: "USD", name: "US Dollar",                       flag: "🇺🇸" },
  { code: "UYU", name: "Uruguayan Peso",                  flag: "🇺🇾" },
  { code: "UZS", name: "Uzbekistani Som",                 flag: "🇺🇿" },
  { code: "VES", name: "Venezuelan Bolívar",              flag: "🇻🇪" },
  { code: "VND", name: "Vietnamese Dong",                 flag: "🇻🇳" },
  { code: "VUV", name: "Vanuatu Vatu",                    flag: "🇻🇺" },
  { code: "WST", name: "Samoan Tala",                     flag: "🇼🇸" },
  { code: "XAF", name: "CFA Franc BEAC",                  flag: "🌍" },
  { code: "XCD", name: "East Caribbean Dollar",           flag: "🌎" },
  { code: "XOF", name: "CFA Franc BCEAO",                 flag: "🌍" },
  { code: "XPF", name: "CFP Franc",                       flag: "🌏" },
  { code: "YER", name: "Yemeni Rial",                     flag: "🇾🇪" },
  { code: "ZAR", name: "South African Rand",              flag: "🇿🇦" },
  { code: "ZMW", name: "Zambian Kwacha",                  flag: "🇿🇲" },
  { code: "ZWL", name: "Zimbabwean Dollar",               flag: "🇿🇼" },
].sort((a, b) => a.code.localeCompare(b.code));

/* Quick-access pairs */
const QUICK_PAIRS = [
  ["USD", "EUR"],
  ["USD", "GBP"],
  ["USD", "JPY"],
  ["EUR", "GBP"],
  ["GBP", "INR"],
  ["USD", "INR"],
];

/* Currency → flag lookup */
const flagMap = Object.fromEntries(CURRENCIES.map(c => [c.code, c.flag]));

/* Rate cache: { base: { rates: {...}, ts: timestamp } } */
const rateCache = {};
const CACHE_TTL = 60 * 60 * 1000; // 1 hour

/* ── DOM References ── */
const fromEl        = document.getElementById("from");
const toEl          = document.getElementById("to");
const fromFlagEl    = document.getElementById("fromFlag");
const toFlagEl      = document.getElementById("toFlag");
const amountEl      = document.getElementById("amount");
const convertBtn    = document.getElementById("convertBtn");
const swapBtn       = document.getElementById("swapBtn");
const loader        = document.getElementById("loader");
const resultContent = document.getElementById("resultContent");
const resultValue   = document.getElementById("resultValue");
const resultRate    = document.getElementById("resultRate");
const resultLabel   = document.getElementById("resultLabel");
const errorMsg      = document.getElementById("errorMsg");
const quickPairsEl  = document.getElementById("quickPairs");
const themeToggle   = document.getElementById("themeToggle");
const knob          = document.getElementById("knob");

/* ── Init: Populate Selects ── */
CURRENCIES.forEach(c => {
  const label = `${c.flag}  ${c.code} — ${c.name}`;
  fromEl.add(new Option(label, c.code));
  toEl.add(new Option(label, c.code));
});

fromEl.value = "USD";
toEl.value   = "EUR";
updateFlags();

/* ── Init: Quick Pairs ── */
QUICK_PAIRS.forEach(([f, t]) => {
  const chip = document.createElement("button");
  chip.className   = "pair-chip";
  chip.textContent = `${flagMap[f]}${flagMap[t]} ${f}/${t}`;
  chip.addEventListener("click", () => {
    fromEl.value = f;
    toEl.value   = t;
    updateFlags();
    convert();
  });
  quickPairsEl.appendChild(chip);
});

/* ── Init: Theme ── */
const savedTheme = localStorage.getItem("theme") || "dark";
document.documentElement.setAttribute("data-theme", savedTheme);
knob.textContent = savedTheme === "dark" ? "🌙" : "☀️";

themeToggle.addEventListener("click", () => {
  const current = document.documentElement.getAttribute("data-theme");
  const next    = current === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", next);
  knob.textContent = next === "dark" ? "🌙" : "☀️";
  localStorage.setItem("theme", next);
});

/* ── Flag Updates ── */
function updateFlags() {
  fromFlagEl.textContent = flagMap[fromEl.value] || "";
  toFlagEl.textContent   = flagMap[toEl.value]   || "";
}

fromEl.addEventListener("change", updateFlags);
toEl.addEventListener("change", updateFlags);

/* ── Swap ── */
swapBtn.addEventListener("click", () => {
  [fromEl.value, toEl.value] = [toEl.value, fromEl.value];
  updateFlags();
  swapBtn.classList.add("spinning");
  swapBtn.addEventListener("animationend", () => swapBtn.classList.remove("spinning"), { once: true });
  if (resultValue.classList.contains("show")) convert();
});

/* ── Event Listeners ── */
convertBtn.addEventListener("click", convert);
amountEl.addEventListener("keydown", e => { if (e.key === "Enter") convert(); });

/* ── Fetch Rates (with cache) ── */
async function fetchRates(base) {
  const cached = rateCache[base];
  if (cached && Date.now() - cached.ts < CACHE_TTL) {
    return cached.rates;
  }

  // Primary API: open.er-api.com (free, no key, CORS-enabled)
  const url = `https://open.er-api.com/v6/latest/${base}`;
  const res  = await fetch(url);

  if (!res.ok) throw new Error(`HTTP ${res.status}`);

  const data = await res.json();

  if (data.result !== "success") throw new Error("API returned error");

  rateCache[base] = { rates: data.rates, ts: Date.now() };
  return data.rates;
}

/* ── Main Convert Function ── */
async function convert() {
  const amount = parseFloat(amountEl.value);

  if (!amount || amount <= 0) {
    showError("Please enter a valid amount.");
    return;
  }

  clearState();

  /* Same currency shortcut */
  if (fromEl.value === toEl.value) {
    showResult(amount, 1, fromEl.value, toEl.value, amount);
    return;
  }

  /* Show loader */
  loader.classList.add("active");
  resultContent.classList.add("hidden");

  try {
    const rates = await fetchRates(fromEl.value);
    const rate  = rates[toEl.value];

    if (!rate) {
      throw new Error(`Rate for ${toEl.value} not in response`);
    }

    showResult(amount, rate, fromEl.value, toEl.value, amount * rate);

  } catch (err) {
    console.warn("Primary fetch failed, trying USD pivot:", err.message);
    await pivotConvert(amount);
  }
}

/* ── Pivot via USD if direct rate unavailable ── */
async function pivotConvert(amount) {
  try {
    const usdRates = await fetchRates("USD");
    const fromRate = usdRates[fromEl.value];
    const toRate   = usdRates[toEl.value];

    if (!fromRate || !toRate) throw new Error("Rates not found via USD pivot");

    const rate      = toRate / fromRate;
    const converted = amount * rate;
    showResult(amount, rate, fromEl.value, toEl.value, converted);

  } catch (err) {
    console.error("Pivot convert failed:", err.message);
    loader.classList.remove("active");
    showError(`Could not retrieve rate for ${fromEl.value} → ${toEl.value}. Please try again.`);
  }
}

/* ── UI Helpers ── */
function clearState() {
  errorMsg.classList.remove("show");
  errorMsg.textContent = "";
  resultValue.classList.remove("show");
  resultRate.classList.remove("show");
}

function showError(msg) {
  loader.classList.remove("active");
  resultContent.classList.add("hidden");
  errorMsg.textContent = msg;
  errorMsg.classList.add("show");
}

function showResult(amount, rate, from, to, converted) {
  loader.classList.remove("active");
  resultContent.classList.remove("hidden");

  resultLabel.textContent = `${flagMap[from] || ""} ${fmt(amount)} ${from} equals`;
  resultValue.textContent = `${flagMap[to]   || ""} ${fmt(converted)} ${to}`;
  resultRate.textContent  = `1 ${from} = ${fmt(rate)} ${to}  ·  1 ${to} = ${fmt(1 / rate)} ${from}`;

  /* Trigger animation on next frame */
  requestAnimationFrame(() => {
    resultValue.classList.add("show");
    resultRate.classList.add("show");
  });
}

/* ── Number Formatter ── */
function fmt(n) {
  if (n === undefined || n === null || isNaN(n)) return "—";

  const opts = n >= 1000
    ? { minimumFractionDigits: 2, maximumFractionDigits: 2 }
    : n >= 1
      ? { minimumFractionDigits: 2, maximumFractionDigits: 4 }
      : { minimumFractionDigits: 2, maximumFractionDigits: 6 };

  return new Intl.NumberFormat("en-US", opts).format(n);
}
