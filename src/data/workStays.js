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
    sourceUrl: 'https://youmin.co/communities/dn-huangshan'
  }
];
