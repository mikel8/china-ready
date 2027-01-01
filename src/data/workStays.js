// Structured public-source snapshot for the first China Ready work-stay finder.
// Listings are leads for comparison, not live availability or operator-confirmed offers.
// Keep original source links and preserve unknowns instead of inferring missing facts.
export const workStays = [
  {
    id: 'ncc-dali',
    name: 'NCC Community',
    localName: 'NCC 社区',
    destination: 'Dali · Yunnan',
    destinationKey: 'dali',
    summary: 'A larger co-living community with shared work and common spaces. The listing says all room types require a two-week minimum.',
    priceFromCnyMonthly: 900,
    priceBasis: 'Four-person dorm bed; private rooms are listed separately.',
    prices: [
      { label: 'Four-person dorm bed', monthlyCny: 900 },
      { label: 'Secondary room', monthlyCny: 2350 },
      { label: 'Private-bath room', monthlyCny: 2750 }
    ],
    minimumStay: 'Two weeks, per listing',
    workspace: 'A shared office is listed; whether access is included in each rate is unclear.',
    connectivity: 'Wi-Fi speed, reliability, and quiet call conditions are not reported.',
    guestEligibility: 'International guest acceptance and registration support are not stated.',
    openQuestions: 'Confirm current rates and dates, room-specific workspace access, guest registration, and whether calls can be taken privately.',
    freshnessNote: 'Directory snapshot checked Jan 1, 2027; verify rates, dates, and access directly before paying.',
    sourceUrl: 'https://youmin.co/communities/ncc-dali',
    secondarySourceLabel: 'Yunnan government report on Dali work-and-stay communities',
    secondarySourceUrl: 'https://yndx.gov.cn/html/260907/21736.html'
  },
  {
    id: 'dalijia',
    name: 'Dali Jia',
    localName: '大理家',
    destination: 'Dali · Yunnan',
    destinationKey: 'dali',
    summary: 'A small creator community near the Erhai S-bend, with a library, café, shared kitchen, and listed workspace. The listing says the DaliHub-operated third-floor space costs extra.',
    priceFromCnyMonthly: 899,
    priceBasis: 'Single room; ensuite and view-room options cost more.',
    prices: [
      { label: 'Single room', monthlyCny: 899 },
      { label: 'Ensuite room', monthlyCny: 1580 },
      { label: 'View ensuite room', monthlyCny: 2180 },
      { label: 'DaliHub third-floor workspace', note: 'Separate charge; amount not listed' }
    ],
    minimumStay: 'Not stated; ask the operator',
    workspace: 'Workspace is listed; DaliHub’s third-floor area has a separate charge.',
    connectivity: 'Wi-Fi speed, reliability, and quiet call conditions are not reported.',
    guestEligibility: 'International guest acceptance and registration support are not stated.',
    openQuestions: 'Confirm the room rate, workspace fee and access hours, international guest acceptance, registration, and internet/call setup.',
    freshnessNote: 'Directory snapshot checked Jan 1, 2027; verify current operations, rates, dates, and access directly before paying.',
    sourceUrl: 'https://youmin.co/communities/dalijia'
  },
  {
    id: 'ncc-huangshan',
    name: 'NCC Huangshan · Heiduo Island',
    localName: 'NCC 黄山·黑多岛',
    destination: 'Huangshan / Yixian · Anhui',
    destinationKey: 'huangshan',
    summary: 'A co-living and creative-work site in Yixian, described as operating since 2024. The public listing includes a workspace and several shared-bed and private-room price points.',
    priceFromCnyMonthly: 900,
    priceBasis: 'Four-person dorm bed; private room listed at ¥1,900/month.',
    prices: [
      { label: 'Four-person dorm bed', monthlyCny: 900 },
      { label: 'Three-person dorm bed', monthlyCny: 1100 },
      { label: 'Two-person dorm bed', monthlyCny: 1400 },
      { label: 'Single room', monthlyCny: 1900 }
    ],
    minimumStay: 'Not stated; ask the operator',
    workspace: 'An office area is listed; whether access is included in the accommodation rate is unclear.',
    connectivity: 'Wi-Fi speed, reliability, and quiet call conditions are not reported.',
    guestEligibility: 'International guest acceptance and registration support are not stated.',
    openQuestions: 'Confirm current rates and dates, the exact location and station transfer, workspace inclusion, guest registration, and call privacy.',
    freshnessNote: 'Directory snapshot checked Jan 1, 2027; verify current rates, dates, and access directly before paying.',
    sourceUrl: 'https://youmin.co/communities/ncc-huangshan',
    secondarySourceLabel: 'Yumudao 2026–2027 community guide',
    secondarySourceUrl: 'https://umudao.com/guides/lv-ju-qu-na-li-zhu-2026-2027-guo-nei-shu-zi-you-min-she-qu-shi-ce-116/'
  },
  {
    id: 'dn-huangshan',
    name: 'DN Huangshan',
    localName: 'DN 黄山',
    destination: 'Huangshan / Yixian · Anhui',
    destinationKey: 'huangshan',
    summary: 'A larger co-living base with multiple shared-room and private-room formats. Public listing details identify a workspace and shared kitchen among the facilities.',
    priceFromCnyMonthly: 350,
    priceBasis: 'Six-person dorm bed; private-room rates are higher.',
    prices: [
      { label: 'Six-person dorm bed', monthlyCny: 350 },
      { label: 'Four-person dorm bed', monthlyCny: 480 },
      { label: 'Queen room / loft', monthlyCny: 1000 },
      { label: 'Twin room', monthlyCny: 1200 },
      { label: 'Accessible room', monthlyCny: 1300 }
    ],
    minimumStay: 'Not stated; ask the operator',
    workspace: 'A shared workspace is listed; included access and hours are unclear.',
    connectivity: 'Wi-Fi speed, reliability, and quiet call conditions are not reported.',
    guestEligibility: 'International guest acceptance and registration support are not stated.',
    openQuestions: 'Confirm exact room and bed basis, current rate and availability, workspace access, guest registration, internet, and call conditions.',
    freshnessNote: 'Directory snapshot checked Jan 1, 2027; verify current rates, dates, and access directly before paying.',
    sourceUrl: 'https://youmin.co/communities/dn-huangshan'
  },
  {
    id: 'kuangye-youth',
    name: 'Kuangye Youth Lab',
    localName: '旷野青年实验室',
    destination: 'Dali · Yunnan',
    destinationKey: 'dali',
    summary: 'A small village co-living base in Bayqiao with shared workspace, kitchen, laundry, and community activities listed. It is outside the old-town core, so daily transport is part of the work-stay plan.',
    priceFromCnyMonthly: 599,
    priceBasis: 'Four-person dorm bed; meals are not included.',
    prices: [
      { label: 'Four-person dorm bed', monthlyCny: 599 },
      { label: 'Shared workspace and listed facilities', note: 'Included in the cited official price sheet' }
    ],
    minimumStay: 'Ask the operator; current minimum not confirmed',
    workspace: 'Shared workspace is included in the cited price sheet.',
    connectivity: 'The source describes gigabit broadband; actual room-level speed and call reliability are unverified.',
    guestEligibility: 'International guest acceptance and registration support are not stated.',
    openQuestions: 'Confirm the current price sheet, availability, minimum stay, guest registration, internet performance in the room, call privacy, and transport options.',
    freshnessNote: 'Price source is an official public post dated Sep 10, 2026; directory snapshot checked Jan 1, 2027. Reconfirm before paying.',
    sourceUrl: 'https://youmin.co/communities/kuangye-youth'
  },
  {
    id: 'sanchonglu',
    name: 'Sanchonglu',
    localName: '三重庐',
    destination: 'Dali · Yunnan',
    destinationKey: 'dali',
    summary: 'A smaller co-living option with a study room, shared kitchen, and laundry listed. The source does not establish that the study room is a call-ready coworking space.',
    priceFromCnyMonthly: 500,
    priceBasis: 'Dorm bed reference; room rates vary by occupancy.',
    prices: [
      { label: 'Dorm bed', monthlyCny: 500 },
      { label: 'Single room', monthlyCny: 1200 },
      { label: 'Shared/double room', monthlyCny: 1400 },
      { label: 'Four-person room', monthlyCny: 2000 }
    ],
    minimumStay: 'Not stated; ask the operator',
    workspace: 'A study room / office area is listed; desk access, hours, and fees are unclear.',
    connectivity: 'Internet speed, reliability, and private-call conditions are not reported.',
    guestEligibility: 'International guest acceptance and registration support are not stated.',
    openQuestions: 'Confirm current operation, rates, dates, the study-room setup and fee, guest registration, and internet/call conditions.',
    freshnessNote: 'Directory warns prices may not have been recently checked; reconfirm all details before paying.',
    sourceUrl: 'https://youmin.co/communities/sanchonglu'
  },
  {
    id: 'cyc-dali',
    name: 'CYC Dali Youth Space',
    localName: 'CYC 大理青年空间（链岛）',
    destination: 'Dali · Yunnan',
    destinationKey: 'dali',
    summary: 'A resident-run co-living space in Dali Old Town’s Yuexi Village, formerly the Dali 706 site. The directory says booking is self-service and public-space use may be available without staying.',
    priceFromCnyMonthly: 960,
    priceBasis: 'Dorm bed reference; double room listed separately at ¥2,370/month.',
    prices: [
      { label: 'Dorm bed', monthlyCny: 960 },
      { label: 'Double room', monthlyCny: 2370 }
    ],
    minimumStay: 'Not stated; ask the operator',
    workspace: 'Public/common space is described; dedicated coworking access and call conditions are not confirmed.',
    connectivity: 'Wi-Fi speed and reliability are not reported.',
    guestEligibility: 'International guest acceptance and registration support are not stated.',
    openQuestions: 'Confirm that the renamed space is currently accepting guests, exact rates and dates, booking method, guest registration, workspace access, and internet.',
    freshnessNote: 'Directory snapshot checked Jan 1, 2027; the former 706 listing is historical. Verify the CYC operation and current booking channel directly.',
    sourceUrl: 'https://youmin.co/communities/706-dali',
    secondarySourceLabel: 'Dali destination directory entry for CYC', 
    secondarySourceUrl: 'https://youmin.co/locations/dali'
  },
  {
    id: 'qimin',
    name: 'Qimin Commune',
    localName: '祁民公社',
    destination: 'Huangshan / Yixian · Anhui',
    destinationKey: 'huangshan',
    summary: 'A rural co-living and local-industry compound in the Huangshan area. The directory lists short-stay accommodation, but the work setup and exact location-to-transit plan need checking.',
    priceFromCnyMonthly: 796,
    priceBasis: 'Four-person dorm bed; two-person dorm bed listed at ¥1,356/month.',
    prices: [
      { label: 'Four-person dorm bed', monthlyCny: 796 },
      { label: 'Two-person dorm bed', monthlyCny: 1356 }
    ],
    minimumStay: 'Short stays are listed; exact minimum not stated',
    workspace: 'A workspace is referenced in the directory; equipment, hours, and inclusion are unclear.',
    connectivity: 'Internet speed, reliability, and private-call conditions are not reported.',
    guestEligibility: 'International guest acceptance and registration support are not stated.',
    openQuestions: 'Confirm current rates, exact address and station transfer, workspace inclusion, guest registration, reliable internet, and private-call options.',
    freshnessNote: 'Directory page checked Jan 1, 2027; listed prices and facility details are not operator-confirmed.',
    sourceUrl: 'https://youmin.co/communities/qimin',
    secondarySourceLabel: 'Huangshan destination overview', 
    secondarySourceUrl: 'https://youmin.co/locations/huangshan'
  }
];
