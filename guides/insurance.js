export const INSURANCE_GUIDES = [
  {
    id: 'types-of-insurance',
    icon: '▤',
    title: 'Types of insurance: what each one actually covers',
    summary: 'A plain-language tour of the main insurance types — health, auto, home, renters, life, disability, and long-term care — and the specific risk each one is built to protect you from.',
    lede: 'Insurance is not a single product. It is a set of policies, each designed to absorb a different kind of loss. Understanding which policy covers which risk is the difference between being protected and being surprised.',
    readTime: '7 min read',
    published: '2026-01-15',
    updated: '2026-11-30',
    source: 'Insurance Information Institute',
    sourceUrl: 'https://www.iii.org/',
    stats: [
      { label: 'Avg health premium', value: '$400/mo' },
      { label: 'Renters cost', value: '$15/mo' },
      { label: 'Life coverage rule', value: '10–15× income' },
      { label: 'Avg disability claim', value: '2+ yrs' }
    ],
    sections: [
      {
        heading: 'Health insurance: the medical safety net',
        body: 'Health insurance is the one policy most people carry without fully understanding. It covers doctor visits, hospital stays, prescriptions, and preventive care — but it is not a blank check. Cosmetic procedures, elective surgeries, and most non-emergency care are excluded or only partially covered. The plan type decides how much you pay out of pocket: an HMO keeps you inside a network at a lower premium; a PPO gives you more freedom at a higher premium; an HDHP has a low premium but a high deductible. The average monthly premium for a 30-year-old in the U.S. is around $400; for a 50-year-old, it can exceed $600.'
      },
      {
        heading: 'Auto insurance: liability, collision, comprehensive',
        body: 'Auto insurance is required by law in all 50 states and exists to protect you when you cause an accident. Liability coverage pays for injuries or damage you cause to others — it is the coverage that shields you from lawsuits. Collision pays for damage to your own vehicle from a crash; comprehensive pays for damage from weather, theft, vandalism, and animal strikes. Medical payments coverage pays for your own injuries regardless of fault. The minimum required coverage varies by state and is rarely enough on its own — a single serious accident can exceed the minimum by an order of magnitude.'
      },
      {
        heading: 'Homeowners and renters insurance',
        body: 'Homeowners insurance covers damage to your home and belongings, plus liability if someone is injured on your property. It covers fire, wind, hail, theft, and vandalism — but not flood or earthquake damage, which require separate policies. Renters insurance is the equivalent for renters: it covers your belongings and liability but not the structure of the building. It is inexpensive — often $10 to $20 per month — and it is the only coverage that protects your personal property if your landlord does not. A renter who loses everything in a fire has no coverage for their belongings without renters insurance.'
      },
      {
        heading: 'Life insurance: replacing income for dependents',
        body: 'Life insurance pays a death benefit to your beneficiaries when you die. It is not health insurance — it does not cover medical expenses. It is for replacing income for dependents after your death. Term life is the most affordable option — it covers a set period and expires. Whole life is more expensive but builds cash value over time. Universal life offers flexibility. The right amount is usually enough to replace your income for your dependents — often 10 to 15 times your annual income, though this is a rule of thumb, not a guarantee.'
      },
      {
        heading: 'Disability insurance: protecting your income',
        body: 'Disability insurance replaces a portion of your income if you cannot work due to illness or injury. It is not the same as health insurance — health covers medical costs, disability covers lost income. Most employers offer short-term disability; long-term disability usually requires a separate policy. It is one of the most overlooked policies, and one of the most consequential — a long-term illness can drain savings faster than any other event. The average disability claim lasts over two years, and the average monthly benefit is around $2,500.'
      },
      {
        heading: 'Long-term care insurance: the rising cost of care',
        body: 'Long-term care insurance covers nursing home, assisted living, and in-home care costs. It is not covered by health insurance and is not covered by Medicare. It is expensive and often underinsured — most people need more than they think. It is worth reviewing in your 50s and 60s, when the risk of needing care rises. The average nursing home costs $100,000 or more per year, and most people underestimate the cost by a wide margin.'
      },
      {
        heading: 'Building the right portfolio',
        body: 'Insurance is not one policy — it is a set of policies, each covering a different risk. Health, auto, home, life, renters, disability, and long-term care each protect against a different scenario. The right combination depends on your income, your family, and your assets. A 30-year-old single person with no dependents needs different coverage than a 50-year-old with two children and a mortgage. The right portfolio is not the biggest one — it is the one matched to the risks you actually face.'
      }
    ],
    faq: [
      { q: 'What is the most important insurance?', a: 'Health insurance — it covers the largest risk most people face. But auto, home, and life insurance are equally important depending on your situation.' },
      { q: 'Do I need both health and disability insurance?', a: 'Yes. Health covers medical costs; disability covers lost income. They are different protections.' },
      { q: 'Is renters insurance worth it?', a: 'Yes — it is inexpensive and covers your belongings and liability.' },
      { q: 'Does life insurance cover health costs?', a: 'No. Life insurance pays a death benefit to beneficiaries — it does not cover medical expenses.' }
    ]
  },
  {
    id: 'deductibles-and-premiums',
    icon: '◐',
    title: 'Deductibles and premiums: how they work together',
    summary: 'What a deductible is, how premiums are calculated, and how to choose the right balance between the two — without overpaying or under-protecting yourself.',
    lede: 'Every health plan is a trade between a fixed monthly cost and an out-of-pocket threshold. The arithmetic is simple; the right balance is not.',
    readTime: '7 min read',
    published: '2026-01-15',
    updated: '2026-11-30',
    source: 'Insurance Information Institute',
    sourceUrl: 'https://www.iii.org/',
    stats: [
      { label: 'Avg deductible', value: '$1,500' },
      { label: 'Avg out-of-pocket max', value: '$7,000' },
      { label: 'Avg premium (30s)', value: '$400/mo' },
      { label: 'Premium delta', value: '~$50/mo' }
    ],
    sections: [
      {
        heading: 'The premium: your fixed monthly cost',
        body: 'A premium is the amount you pay each month to keep your insurance active. It is fixed — it does not change based on how much you use the coverage. Premiums are calculated from age, health, location, coverage amount, and deductible. Younger people pay less; healthier people pay less; people in high-cost areas pay more. The average monthly premium for a 30-year-old in the U.S. is around $400; for a 50-year-old, it can exceed $600.'
      },
      {
        heading: 'The deductible: your out-of-pocket threshold',
        body: 'A deductible is the amount you pay out of pocket before your insurance kicks in. If your deductible is $1,500 and you have a $5,000 medical bill, you pay $1,500 and the insurance pays $3,500. A higher deductible means a lower premium; a lower deductible means a higher premium. The average deductible in the U.S. is around $1,500 for a single person and $3,000 for a family.'
      },
      {
        heading: 'The inverse relationship, with worked numbers',
        body: 'Premiums and deductibles move in opposite directions. A $1,000 deductible means a higher premium; a $5,000 deductible means a lower premium. The right balance depends on your emergency fund. If you have $5,000 saved, a $5,000 deductible makes sense — you can afford the out-of-pocket cost. If you do not have that, a $1,000 deductible is safer even if it costs more per month. The rule of thumb: the deductible should be an amount you can pay without dipping into savings.'
      },
      {
        heading: 'The out-of-pocket maximum: the ceiling',
        body: 'The out-of-pocket maximum is the most you will pay in a year, regardless of how much you use the coverage. After you reach this number, insurance pays 100% of covered expenses. This is the number that protects you from catastrophic bills. The average out-of-pocket maximum in the U.S. is around $7,000 for a single person and $14,000 for a family.'
      },
      {
        heading: 'The arithmetic of a bad trade',
        body: 'Choosing the cheapest premium without checking the deductible is the most common mistake. If you save $50 per month on a $5,000 deductible, you may pay $5,000 out of pocket in a single year — the savings evaporate. A $50/month savings on a $5,000 deductible is only worth it if you have a $5,000 emergency fund.'
      },
      {
        heading: 'Annual review: the policy is not set in stone',
        body: 'Review your policy annually. Your health changes, your income changes, your family changes. The deductible that worked last year may not work this year. Review the premium, the deductible, and the out-of-pocket maximum — and adjust accordingly. If you have had a major medical event, a higher deductible may no longer make sense.'
      }
    ],
    faq: [
      { q: 'What is the difference between a premium and a deductible?', a: 'A premium is the monthly payment; a deductible is the out-of-pocket cost before insurance kicks in.' },
      { q: 'Should I choose a high or low deductible?', a: 'It depends on your emergency fund. If you can afford the out-of-pocket cost, a higher deductible lowers your premium.' },
      { q: 'What is the out-of-pocket maximum?', a: 'The most you will pay in a year, regardless of how much you use the coverage.' },
      { q: 'How often should I review my policy?', a: 'Annually — your health, income, and family change.' }
    ]
  },
  {
    id: 'health-insurance-basics',
    icon: '✚',
    title: 'Health insurance basics: what every policy covers',
    summary: 'The essential components of a health insurance policy — premiums, deductibles, copays, coinsurance, and out-of-pocket maximums — and how they interact.',
    lede: 'A health policy is a stack of numbers. Each one answers a different question: what do you pay each month, what do you pay before coverage starts, and what is the ceiling if things go wrong.',
    readTime: '7 min read',
    published: '2026-01-15',
    updated: '2026-11-30',
    source: 'healthcare.gov',
    sourceUrl: 'https://www.healthcare.gov/',
    stats: [
      { label: 'Avg premium (30s)', value: '$400/mo' },
      { label: 'Avg deductible', value: '$1,500' },
      { label: 'Avg out-of-pocket max', value: '$7,000' },
      { label: 'Copay range', value: '$20–$50' }
    ],
    sections: [
      {
        heading: 'The contract: what a health policy is',
        body: 'A health insurance policy is a contract between you and an insurer. You pay a premium each month; the insurer pays a portion of your medical expenses. The policy covers preventive care, doctor visits, hospital stays, and prescriptions — but not everything. The plan type — HMO, PPO, EPO, HDHP — determines how much you pay out of pocket and how flexible your provider choices are. An HMO requires you to stay within a network; a PPO gives you more freedom at a higher premium; an HDHP has a low premium but a high deductible.'
      },
      {
        heading: 'Premiums: the fixed monthly cost',
        body: 'A premium is the monthly payment. It is fixed and does not change based on how much you use the coverage. Premiums are calculated based on age, health, location, and coverage amount. Younger people pay less; healthier people pay less; people in high-cost areas pay more. The average monthly premium for a 30-year-old in the U.S. is around $400; for a 50-year-old, it can exceed $600.'
      },
      {
        heading: 'Deductibles: the threshold before coverage begins',
        body: 'A deductible is the amount you pay out of pocket before insurance kicks in. If your deductible is $1,500 and you have a $5,000 bill, you pay $1,500 and insurance pays $3,500. The average deductible in the U.S. is around $1,500 for a single person and $3,000 for a family.'
      },
      {
        heading: 'Copays and coinsurance: two different payment styles',
        body: 'A copay is a fixed fee for a specific service — a doctor visit, a prescription, a specialist. Copays are usually $20 to $50 per visit and do not count toward your deductible. Coinsurance is the percentage you pay after the deductible is met. If your coinsurance is 20%, you pay 20% of the bill after the deductible. Copays are fixed; coinsurance is a percentage — the two work differently.'
      },
      {
        heading: 'The out-of-pocket maximum: the ceiling',
        body: 'The out-of-pocket maximum is the most you will pay in a year, regardless of how much you use the coverage. After you reach this number, insurance pays 100% of covered expenses. The average out-of-pocket maximum in the U.S. is around $7,000 for a single person and $14,000 for a family.'
      },
      {
        heading: 'What is excluded: the fine print',
        body: 'Health insurance does not cover everything: cosmetic procedures, elective surgeries, most non-emergency care, and alternative treatments are often excluded. Some plans cover more; others cover less. Read the policy carefully — the exclusions are just as important as the coverage.'
      },
      {
        heading: 'The right combination for your situation',
        body: 'A health insurance policy is a set of numbers: premium, deductible, copay, coinsurance, and out-of-pocket maximum. The right combination depends on your health, your income, and your tolerance for out-of-pocket risk. A young, healthy person with a strong emergency fund may benefit from a high-deductible plan. A person with chronic conditions may benefit from a low-deductible plan.'
      }
    ],
    faq: [
      { q: 'What is the difference between a deductible and a copay?', a: 'A deductible is the out-of-pocket cost before insurance kicks in; a copay is a fixed fee for a specific service.' },
      { q: 'What is coinsurance?', a: 'The percentage you pay after the deductible is met.' },
      { q: 'What is the out-of-pocket maximum?', a: 'The most you will pay in a year, regardless of how much you use the coverage.' },
      { q: 'What is not covered by health insurance?', a: 'Cosmetic procedures, elective surgeries, and most non-emergency care are often excluded.' }
    ]
  },
  {
    id: 'auto-insurance-basics',
    icon: '▰',
    title: 'Auto insurance basics: liability, collision, comprehensive',
    summary: 'The three main types of auto insurance — liability, collision, and comprehensive — and what each one covers, plus the coverage most people overlook.',
    lede: 'Auto insurance is mandatory, but the minimum required coverage is rarely enough. The three core coverages answer three different questions: who pays for the other driver, who pays for your car, and who pays for the unexpected.',
    readTime: '7 min read',
    published: '2026-01-15',
    updated: '2026-11-30',
    source: 'National Association of Insurance Commissioners',
    sourceUrl: 'https://www.naic.org/',
    stats: [
      { label: 'Min liability (most states)', value: '$25k/$50k' },
      { label: 'Avg collision deductible', value: '$500' },
      { label: 'Uninsured driver share', value: '~12%' },
      { label: 'Avg annual premium', value: '$1,500' }
    ],
    sections: [
      {
        heading: 'What auto insurance actually does',
        body: 'Auto insurance covers damage to your vehicle, injury to others, and injury to you. It is required by law in all 50 states. The minimum required coverage varies by state — most states require liability coverage of $25,000 per person, $50,000 per accident, and $10,000 for property damage. The minimum is rarely enough on its own. A single serious accident can exceed the minimum by an order of magnitude.'
      },
      {
        heading: 'Liability coverage: protecting others',
        body: 'Liability coverage pays for injuries or damage you cause to others. If you hit another car and the other driver is injured, liability coverage pays for their medical bills and car repairs. It does not pay for damage to your own vehicle. It is the coverage that protects you from lawsuits — and it is the one most people under-insure. A $300,000 liability claim can exceed the minimum by a wide margin.'
      },
      {
        heading: 'Collision coverage: protecting your vehicle',
        body: 'Collision coverage pays for damage to your own vehicle if you hit another car or object. It does not cover damage from weather, theft, or vandalism. Collision coverage has a deductible — you pay the deductible, insurance pays the rest. If your car is older and worth less than the deductible, collision coverage may not be worth it. The average collision deductible in the U.S. is around $500.'
      },
      {
        heading: 'Comprehensive coverage: protecting against non-collision events',
        body: 'Comprehensive coverage pays for damage to your vehicle from non-collision events: weather, theft, vandalism, and animal strikes. It also has a deductible. Comprehensive is the coverage that protects you from the events you cannot control — a tree falling on your car, a hailstorm, a theft. The average comprehensive deductible in the U.S. is around $500.'
      },
      {
        heading: 'Uninsured and underinsured motorist coverage',
        body: 'Uninsured and underinsured motorist coverage pays for your injuries if you are hit by a driver who does not have insurance or does not have enough insurance. It is optional in some states but strongly recommended. A large share of drivers in some states are uninsured — this coverage is the protection against that risk. The average uninsured motorist claim is around $10,000.'
      },
      {
        heading: 'Medical payments coverage',
        body: 'Medical payments coverage pays for your injuries regardless of fault. It is optional in most states but is useful if you are in a car accident and do not have health insurance. It is a small amount of coverage — often $1,000 to $5,000 — but it can prevent a small accident from becoming a large bill.'
      },
      {
        heading: 'The coverage gap most people miss',
        body: 'The minimum required coverage protects the other driver but not your own vehicle. If you are at fault in an accident, you are responsible for your own vehicle damage. Review your policy annually — your vehicle, your driving habits, and your tolerance for risk change.'
      }
    ],
    faq: [
      { q: 'What is the minimum required auto insurance?', a: 'Liability coverage — varies by state. Most states require $25,000 per person, $50,000 per accident, and $10,000 for property damage.' },
      { q: 'What is the difference between collision and comprehensive?', a: 'Collision covers damage from hitting another object; comprehensive covers damage from weather, theft, and vandalism.' },
      { q: 'Do I need uninsured motorist coverage?', a: 'Yes — it pays for your injuries if you are hit by an uninsured driver.' },
      { q: 'Should I review my policy annually?', a: 'Yes — your vehicle, your driving habits, and your tolerance for risk change.' }
    ]
  },
  {
    id: 'homeowners-insurance',
    icon: '⌂',
    title: 'Homeowners insurance: what it covers and what it does not',
    summary: 'What homeowners insurance covers — damage to your home, belongings, and liability — and what it does not cover, including the exclusions most people miss.',
    lede: 'Homeowners insurance is one of the few policies that protects both the structure of your home and your personal belongings. It also excludes the two events most people forget: flood and earthquake.',
    readTime: '6 min read',
    published: '2026-01-15',
    updated: '2026-11-30',
    source: 'Insurance Information Institute',
    sourceUrl: 'https://www.iii.org/',
    stats: [
      { label: 'Avg premium', value: '$1,200/yr' },
      { label: 'Avg liability limit', value: '$300,000' },
      { label: 'Renters cost', value: '$10–$20/mo' },
      { label: 'Avg belongings value', value: '$30–50k' }
    ],
    sections: [
      {
        heading: 'What homeowners insurance actually covers',
        body: 'Homeowners insurance covers damage to your home and belongings, plus liability if someone is injured on your property. It covers fire, wind, hail, theft, and vandalism. It also covers additional living expenses if your home is uninhabitable — hotel stays, meals, and temporary housing. The average homeowners insurance premium in the U.S. is around $1,200 per year.'
      },
      {
        heading: 'What it does not cover: the exclusions',
        body: 'Homeowners insurance does not cover flood or earthquake damage — those require separate policies. It does not cover normal wear and tear — plumbing leaks, roof damage from age, and foundation issues are not covered. It does not cover damage from neglect — if you ignore a leak for months, the damage is not covered. The exclusions are just as important as the coverage.'
      },
      {
        heading: 'Liability coverage: protecting against lawsuits',
        body: 'Liability coverage pays for injuries or damage you cause to others. If someone is injured on your property, liability coverage pays for their medical bills and legal fees. This is the coverage that protects you from lawsuits — and it is the one most people under-insure. A $300,000 liability claim can exceed the policy limit. The average liability coverage in the U.S. is $300,000.'
      },
      {
        heading: 'Renters insurance: the equivalent for renters',
        body: 'Renters insurance covers your belongings and liability if you rent. It is inexpensive — often $10 to $20 per month — and it is the only coverage that protects your personal property if your landlord does not. It covers theft, fire, and liability, but not the structure of the building. A renter who loses everything in a fire has no coverage for their belongings without renters insurance.'
      },
      {
        heading: 'The coverage gap: structure vs belongings',
        body: 'The minimum coverage protects the structure but not the belongings. Review your policy annually — your home, your belongings, and your liability exposure change. The average renter has $30,000 to $50,000 in belongings — most policies cover far less.'
      },
      {
        heading: 'Additional living expenses: the hidden benefit',
        body: 'If your home is uninhabitable due to a covered event, homeowners insurance covers additional living expenses — hotel stays, meals, and temporary housing. This is the coverage that keeps you stable during a crisis, and it is often overlooked. The average additional living expense coverage is $10,000 to $20,000.'
      }
    ],
    faq: [
      { q: 'What does homeowners insurance cover?', a: 'Damage to your home, belongings, and liability — fire, wind, hail, theft, and vandalism.' },
      { q: 'What does homeowners insurance not cover?', a: 'Flood, earthquake, normal wear and tear, and damage from neglect.' },
      { q: 'Is renters insurance worth it?', a: 'Yes — it is inexpensive and covers your belongings and liability.' },
      { q: 'How often should I review my policy?', a: 'Annually — your home, belongings, and liability exposure change.' }
    ]
  },
  {
    id: 'life-insurance-basics',
    icon: '♦',
    title: 'Life insurance basics: term vs whole vs universal',
    summary: 'The three main types of life insurance — term, whole, and universal — and how they differ in cost, coverage, and flexibility.',
    lede: 'Life insurance is not one product. Term, whole, and universal each solve a different problem — and the cheapest option is not always the right one.',
    readTime: '7 min read',
    published: '2026-01-15',
    updated: '2026-11-30',
    source: 'Insurance Information Institute',
    sourceUrl: 'https://www.iii.org/',
    stats: [
      { label: 'Term (30s)', value: '$20–$30/mo' },
      { label: 'Whole (30s)', value: '$200–$400/mo' },
      { label: 'Universal (30s)', value: '$150–$300/mo' },
      { label: 'Coverage rule', value: '10–15× income' }
    ],
    sections: [
      {
        heading: 'What life insurance actually does',
        body: 'Life insurance pays a death benefit to your beneficiaries when you die. It is not health insurance — it does not cover medical expenses. It is for replacing income for dependents after your death. The death benefit is a one-time payment — it does not grow over time. It is for replacing income, not for building wealth.'
      },
      {
        heading: 'Term life: the affordable option',
        body: 'Term life is the most affordable option — it covers a set period (10, 20, or 30 years) and expires. It does not build cash value. It is best for people who need coverage for a specific period — a mortgage, a child\'s education, a dependent. Term life is the right choice for most people. The average 20-year term life policy for a 30-year-old costs $20 to $30 per month.'
      },
      {
        heading: 'Whole life: the permanent option',
        body: 'Whole life is more expensive but builds cash value over time. The cash value grows at a guaranteed rate and can be borrowed against. It is best for people who want a permanent policy with a savings component. The average whole life policy costs $200 to $400 per month for a 30-year-old.'
      },
      {
        heading: 'Universal life: the flexible option',
        body: 'Universal life offers flexibility — you can adjust the premium and the death benefit. It builds cash value at a variable rate. It is best for people who want flexibility and a savings component. Universal life is more complex than term life — it is not the right choice for everyone. The average universal life policy costs $150 to $300 per month for a 30-year-old.'
      },
      {
        heading: 'How to choose',
        body: 'Term life is best for most people — it is affordable and covers a specific period. Whole life is best for people who want a permanent policy with a savings component. Universal life is best for people who want flexibility. The right choice depends on your income, your dependents, and your financial goals.'
      },
      {
        heading: 'How much coverage do you need?',
        body: 'A common rule of thumb is 10 to 15 times your annual income — but this is not a guarantee. The right amount depends on your dependents, your debts, your mortgage, and your financial goals. A licensed financial professional can help you calculate this. The rule of thumb is a starting point, not a final answer.'
      },
      {
        heading: 'The coverage gap: cheapest is not best',
        body: 'Choosing the cheapest policy without checking the coverage is a common mistake. If the coverage is too low, the death benefit is not enough. Review your policy annually — your income, dependents, and financial goals change.'
      }
    ],
    faq: [
      { q: 'What is the difference between term and whole life?', a: 'Term life covers a set period and expires; whole life is permanent and builds cash value.' },
      { q: 'What is universal life?', a: 'Universal life offers flexibility — you can adjust the premium and the death benefit.' },
      { q: 'How much life insurance do I need?', a: 'Enough to replace your income for dependents — a common rule of thumb is 10 to 15 times your annual income, but a licensed professional can help you calculate this.' },
      { q: 'Should I review my policy annually?', a: 'Yes — your income, dependents, and financial goals change.' }
    ]
  },
  {
    id: 'claims-process',
    icon: '✓',
    title: 'The claims process: how to file and what to expect',
    summary: 'What happens when you file a claim — the steps, the timeline, and how to avoid the delays that most people hit.',
    lede: 'Filing a claim is a four-step process. The steps are simple; the mistakes are not. Most delays come from documentation, not from the insurer.',
    readTime: '6 min read',
    published: '2026-01-15',
    updated: '2026-11-30',
    source: 'National Association of Insurance Commissioners',
    sourceUrl: 'https://www.naic.org/',
    stats: [
      { label: 'Typical timeline', value: '30 days' },
      { label: 'Common delay', value: 'Documentation' },
      { label: 'Appeal right', value: 'Yes' },
      { label: 'Denial reason', value: 'Misunderstanding' }
    ],
    sections: [
      {
        heading: 'What a claim actually is',
        body: 'A claim is a request for payment from your insurance company. You file a claim when something happens that your policy covers — a car accident, a medical expense, a home repair. The insurance company reviews the claim and pays the covered amount. A claim is not a complaint — it is a request for payment.'
      },
      {
        heading: 'The four steps',
        body: 'Step 1: Notify your insurance company — call or file online. Step 2: Submit documentation — receipts, bills, photos, police reports. Step 3: The insurance company reviews the claim — this can take 30 days or more. Step 4: The insurance company pays the covered amount — by check, direct deposit, or credit card. The steps are simple — the key is to submit documentation immediately.'
      },
      {
        heading: 'What documentation you need',
        body: 'Documentation varies by claim type. For auto claims: photos of the damage, police reports, repair estimates. For health claims: medical bills, receipts, doctor notes. For home claims: photos of the damage, repair estimates, receipts. Keep all documentation organized and accessible — the insurance company needs it to review the claim.'
      },
      {
        heading: 'The three most common delays',
        body: 'The most common delay is documentation — missing receipts, unclear bills, incomplete photos. The second most common delay is verification — the insurance company needs to verify the claim before paying. The third is processing time — the insurance company reviews claims in order, and complex claims take longer. Submit documentation immediately, keep it organized, and follow up if the claim is delayed.'
      },
      {
        heading: 'What if the claim is denied?',
        body: 'If the claim is denied, you have the right to appeal. Ask the insurance company for a reason — the denial is often based on a misunderstanding of the policy. Gather documentation that supports your claim and submit an appeal. If the appeal is denied, you can file a complaint with the state insurance department.'
      },
      {
        heading: 'The goal: file correctly, get paid',
        body: 'The claims process is not complicated — it is a set of steps: notify, submit documentation, wait, receive payment. The key is to submit documentation immediately and to follow up if the claim is delayed. The goal is not to file the claim — it is to file it correctly and to get the payment you are owed.'
      }
    ],
    faq: [
      { q: 'How long does a claim take?', a: 'Typically 30 days — but complex claims can take longer.' },
      { q: 'What documentation do I need?', a: 'Receipts, bills, photos, police reports, doctor notes — varies by claim type.' },
      { q: 'What if my claim is denied?', a: 'You can appeal. Ask for a reason, gather documentation, and submit an appeal.' },
      { q: 'How do I avoid delays?', a: 'Submit documentation immediately, keep it organized, and follow up if the claim is delayed.' }
    ]
  },
  {
    id: 'renewal-reminder',
    icon: '◷',
    title: 'Renewal reminders: how to avoid lapses',
    summary: 'Why renewal reminders matter, how to set them up, and how to avoid lapses that could leave you uninsured.',
    lede: 'Most lapses are not caused by a cancelled policy. They are caused by forgetfulness. A 30-day reminder is the cheapest protection you can buy.',
    readTime: '5 min read',
    published: '2026-01-15',
    updated: '2026-11-30',
    source: 'Insurance Information Institute',
    sourceUrl: 'https://www.iii.org/',
    stats: [
      { label: 'Reminder window', value: '30 days' },
      { label: 'Lapse cause', value: 'Forgetfulness' },
      { label: 'Review items', value: '3' },
      { label: 'Premium increase', value: 'Common' }
    ],
    sections: [
      {
        heading: 'Why renewal reminders matter',
        body: 'Most lapses happen because of forgetfulness — not because the policy was cancelled. If you miss the renewal date, your coverage lapses and you are uninsured. A renewal reminder keeps you on track and prevents lapses. The reminder is not a formality — it is the protection that keeps you insured.'
      },
      {
        heading: 'How to set up a reminder',
        body: 'Set a reminder 30 days before the renewal date. Use a calendar, a phone alarm, or a reminder app. The reminder should include the renewal date, the premium, and the coverage amount. The goal is to review the policy and renew it on time.'
      },
      {
        heading: 'What to review before renewing',
        body: 'Review the premium, the deductible, and the coverage amount. Check if the premium has increased — it often does. Check if the coverage has changed — it often does. And check if you need more coverage — your income, your family, and your assets change.'
      },
      {
        heading: 'What to do if the premium increases',
        body: 'If the premium increases, review the policy. Check if the coverage has changed — if it has, the increase may be justified. If the coverage has not changed, shop around — compare quotes from other insurers. The goal is not to accept the increase — it is to get the right coverage at the right price.'
      },
      {
        heading: 'What to do if you cannot afford the premium',
        body: 'If you cannot afford the premium, review the policy. Check if you can reduce the coverage — if you can, do it. Check if you can increase the deductible — if you can, do it. And check if you can switch to a different insurer — if you can, do it. The goal is not to lapse — it is to keep coverage.'
      },
      {
        heading: 'The renewal notice: an opportunity, not a formality',
        body: 'The renewal notice is not just a reminder — it is an opportunity to review the policy and to get the right coverage at the right price. Ignoring it is the most common mistake.'
      }
    ],
    faq: [
      { q: 'Why do renewal reminders matter?', a: 'Most lapses happen because of forgetfulness — not because the policy was cancelled.' },
      { q: 'How far in advance should I set a reminder?', a: '30 days before the renewal date.' },
      { q: 'What should I review before renewing?', a: 'The premium, the deductible, and the coverage amount.' },
      { q: 'What if the premium increases?', a: 'Review the policy, check if the coverage has changed, and shop around.' }
    ]
  },
  {
    id: 'premium-comparison',
    icon: '◉',
    title: 'Premium comparison: how to compare quotes',
    summary: 'How to compare insurance quotes — what to look at, what to ignore, and how to choose the right policy.',
    lede: 'The same coverage can cost 20 to 30 percent more at one insurer than another. Comparing quotes is the single most effective way to get the right coverage at the right price.',
    readTime: '6 min read',
    published: '2026-01-15',
    updated: '2026-11-30',
    source: 'Consumer Financial Protection Bureau',
    sourceUrl: 'https://www.consumerfinance.gov/',
    stats: [
      { label: 'Price variance', value: '20–30%' },
      { label: 'Quotes to get', value: '3–5' },
      { label: 'Key metrics', value: '4' },
      { label: 'Switch trigger', value: 'Premium↑' }
    ],
    sections: [
      {
        heading: 'Why compare quotes at all',
        body: 'Insurance premiums vary widely — the same coverage can cost 20 to 30 percent more at one insurer than another. Comparing quotes is the single most effective way to get the right coverage at the right price. The difference is not in the coverage — it is in the price.'
      },
      {
        heading: 'What to look at',
        body: 'Look at the premium, the deductible, the coverage amount, and the out-of-pocket maximum. Do not look at the insurer\'s name, the brand, or the marketing. Look at the numbers. The numbers are the only thing that matters.'
      },
      {
        heading: 'What to ignore',
        body: 'Do not ignore the premium — it is the price. Do not ignore the deductible — it is the out-of-pocket cost. Do not ignore the coverage amount — it is the protection. And do not ignore the out-of-pocket maximum — it is the most you will pay. The marketing is not the coverage — the numbers are.'
      },
      {
        heading: 'How to compare',
        body: 'Get quotes from at least 3 to 5 insurers. Compare the premium, the deductible, the coverage amount, and the out-of-pocket maximum. Choose the policy that offers the best coverage at the right price. The goal is not the cheapest policy — it is the right policy.'
      },
      {
        heading: 'The cheapest policy is not always the best deal',
        body: 'Choosing the cheapest policy without checking the deductible is a common mistake. If the coverage is too low, the protection is not enough. Review the numbers — not the marketing.'
      },
      {
        heading: 'When to switch insurers',
        body: 'Switch insurers if the premium increases significantly, if the coverage decreases, or if the deductible increases. Do not switch insurers just because the premium is lower — the coverage may be worse. The goal is not to switch — it is to get the right coverage at the right price.'
      }
    ],
    faq: [
      { q: 'How many quotes should I get?', a: 'At least 3 to 5.' },
      { q: 'What should I look at?', a: 'The premium, the deductible, the coverage amount, and the out-of-pocket maximum.' },
      { q: 'What should I ignore?', a: 'The insurer\'s name, the brand, and the marketing.' },
      { q: 'When should I switch insurers?', a: 'If the premium increases significantly, if the coverage decreases, or if the deductible increases.' }
    ]
  },
  {
    id: 'deductible-calculator',
    icon: '◑',
    title: 'Deductible calculator: how to choose the right deductible',
    summary: 'How to use a deductible calculator — how to estimate your out-of-pocket cost, how to choose the right deductible, and how to balance cost and risk.',
    lede: 'A deductible calculator shows you the numbers. The right deductible is the one you can afford without dipping into savings.',
    readTime: '5 min read',
    published: '2026-01-15',
    updated: '2026-11-30',
    source: 'Insurance Information Institute',
    sourceUrl: 'https://www.iii.org/',
    stats: [
      { label: 'Avg deductible', value: '$1,500' },
      { label: 'Rule of thumb', value: 'Emergency fund' },
      { label: 'Adjust trigger', value: 'Annual' },
      { label: 'Goal', value: 'Right balance' }
    ],
    sections: [
      {
        heading: 'What a deductible calculator actually does',
        body: 'A deductible calculator estimates your out-of-pocket cost based on your deductible, your premium, and your expected usage. It helps you choose the right deductible for your situation. The calculator is a tool — not a solution.'
      },
      {
        heading: 'How it works',
        body: 'Enter your deductible, your premium, and your expected annual usage. The calculator estimates your out-of-pocket cost and your total annual cost. The goal is to find the deductible that balances cost and risk. The calculator does not tell you the right deductible — it shows you the numbers.'
      },
      {
        heading: 'How to choose the right deductible',
        body: 'If you have a strong emergency fund, a higher deductible makes sense — you can afford the out-of-pocket cost. If you do not have an emergency fund, a lower deductible is safer — you do not want to be hit with a $5,000 bill. The rule of thumb: the deductible should be an amount you can pay without dipping into savings.'
      },
      {
        heading: 'The cheapest premium is not always the best deal',
        body: 'Choosing the cheapest premium without checking the deductible is a common mistake. If you have to pay $5,000 out of pocket, the savings are not worth it. Review the numbers — not the marketing.'
      },
      {
        heading: 'When to adjust',
        body: 'Adjust the deductible if your emergency fund changes, if your health changes, or if your family changes. Do not adjust the deductible just because the premium increases — review the policy and adjust accordingly.'
      },
      {
        heading: 'The calculator is a tool, not a solution',
        body: 'A deductible calculator is a tool — not a solution. The right deductible depends on your emergency fund, your health, and your tolerance for out-of-pocket risk. The goal is not the cheapest premium — it is the right balance for your situation.'
      }
    ],
    faq: [
      { q: 'What is a deductible calculator?', a: 'A tool that estimates your out-of-pocket cost based on your deductible, premium, and expected usage.' },
      { q: 'How do I choose the right deductible?', a: 'Based on your emergency fund — if you can afford the out-of-pocket cost, a higher deductible lowers your premium.' },
      { q: 'What is the out-of-pocket maximum?', a: 'The most you will pay in a year, regardless of how much you use the coverage.' },
      { q: 'How often should I review my deductible?', a: 'Annually — your health, income, and family change.' }
    ]
  }
];
