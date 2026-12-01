window.DEMO_FLOWS = {

  meta: {
    eyebrow: 'SMB AE Tools',
    title: 'Strategic Sales Intelligence',
    feedbackUrl: 'https://notebook.google.com/notebook/e857ae0f-1d2c-44cf-8a64-a1ffa99b4078',
    footer: 'Strategic Sales Intelligence · Salesforce UX · Prototype only — not production code'
  },

  team: {
    idea: [
      {
        name: 'Charles Jones',
        role: 'AE, Tableau Specialist',
        avatar: 'https://avatars.slack-edge.com/2024-01-19/6505431414884_95c8c35b9a1c455617b1_original.png'
      }
    ],
    validated: [
      { name: 'Karla Cruz',         role: 'Premier Success, Asso Sales Exec', avatar: 'https://avatars.slack-edge.com/2022-11-29/4464067357488_951f4fc5506e54822682_original.jpg' },
      { name: 'Anna Chang',         role: 'Named AE',                         avatar: 'https://ca.slack-edge.com/E7T5PNK3P-U01JH3249J4-e7557b72d98b-512' },
      { name: 'Neriman Kara',       role: 'Named AE',                         avatar: 'https://ca.slack-edge.com/E7T5PNK3P-U02F06MNMUM-b0941a023a52-192' },
      { name: 'Davidson Chia',      role: 'RVP Sales',                        avatar: 'https://ca.slack-edge.com/E7T5PNK3P-U01GLPHLNQ1-22b9438e1035-512' },
      { name: 'Natalie Austin',     role: 'Named AE 10',                      avatar: 'https://ca.slack-edge.com/E7T5PNK3P-U010YUGDR4H-4b3d42e17427-512' },
      { name: 'Jonathan Cournoyer', role: 'Named AE',                         avatar: 'https://ca.slack-edge.com/E7T5PNK3P-U01JKBLBN4E-ff4c2ff21179-192' },
      { name: 'Andrew Cohen',       role: 'Territory AE',                     avatar: 'https://ca.slack-edge.com/E7T5PNK3P-U01UXNB4EH2-d61eb81d8588-192' },
      { name: 'Michael Berube',     role: 'Senior Manager, Sales',            avatar: 'https://ca.slack-edge.com/E7T5PNK3P-U02HKL9CT3M-d29299a43e31-512' },
      { name: 'Fred Huang',         role: 'Named AE',                         avatar: 'https://ca.slack-edge.com/E7T5PNK3P-U01T6V0MJ0K-812ba85ee588-512' },
      { name: 'Maria Mann',         role: 'Named AE',                         avatar: 'https://ca.slack-edge.com/E7T5PNK3P-U01GEMNRW9J-2d2f4cb8ba85-512' },
      { name: 'Nathan Douglass',    role: 'Territory AE',                     avatar: 'https://ca.slack-edge.com/E7T5PNK3P-U03EHS6T754-cb88c1a5b5c1-192' },
      { name: 'Kendra Kolb',        role: 'Territory AE 5',                   avatar: 'https://ca.slack-edge.com/E7T5PNK3P-U01JX10QYAU-f1ae86d2f769-192' }
    ],
    design: [
      { name: 'Nam Hua',       role: 'Lead Product Designer', avatar: 'https://avatars.slack-edge.com/2023-06-19/5450290022387_9e7f18a4f3ef3c50ec82_original.jpg' },
      { name: 'Alifiya Naik',  role: 'Lead UX Designer',      avatar: 'https://avatars.slack-edge.com/2024-11-15/8061160640560_c245581c9b4a789386a4_original.jpg' }
    ]
  },

  comparison: {
    today: {
      heading: "Today's experience",
      items: [
        'AEs manually review customer contracts and account information across multiple tools',
        'Pricing, discounts, and deal scenarios are modeled in spreadsheets',
        'Proposals are created manually, with Deal Desk pre-approvals sought separately when needed',
        'Quotes are manually created in Org 62, often resulting in pricing errors and product validation issues',
        'Rework and delays are common due to additional approval requirements surfacing late',
        'The overall process is fragmented, time-consuming, and requires significant coordination across teams'
      ]
    },
    new: {
      heading: 'Strategic Sales Intelligence',
      items: [
        'Account footprint, contract data, usage trends, and market signals surfaced in Slack — no manual research before a call',
        'Pitch reasoning and proof points pulled from account context and call notes in seconds',
        'Three ranked deal scenarios modeled instantly — with deal score, approval level, and ACV impact per option',
        'Discount levels against each SKU surface the required approval tier — L1 manager through L3 Deal Desk — before negotiations begin',
        'Negotiation counter-proposals generated in context, with deal score updating live as discounts change',
        'Quote drafted in Org 62 from the same thread — no tool switching, no re-entering data'
      ]
    }
  },

  flows: [
    {
      id: '01',
      number: 'Flow 01',
      name: 'Quoting Flow — New Business',
      tagline: '',
      description: 'AE navigates to the Signals app and uses an agent to trigger a scenario for an opportunity, sends it to manager for review, generates a deal desk ticket and seamlessly converts the scenario to quote and publishes to Org 62.',
      status: 'ready',
      estimatedTime: '~5 min',
      buttons: [
        { label: 'Agent →', url: 'index.html?flow=01' }
      ],
      phases: [
        { label: '1 · Opportunity Review',  desc: 'AE triggers /quote and reviews the opportunity details in Slack' },
        { label: '2 · Pricing Scenarios',   desc: 'Agent generates scenarios — AE picks the best fit' },
        { label: '3 · Manager Feedback',    desc: 'Scenario shared for manager review before submitting' },
        { label: '4 · Billing & Terms',     desc: 'AE confirms billing cycle and sets contract terms' },
        { label: '5 · Publish to Org 62',   desc: 'Quote submitted and published without leaving Slack' }
      ]
    },
    {
      id: '04',
      number: 'Flow 02',
      name: 'Quoting Flow — Slackbot',
      tagline: 'Full-screen Slackbot experience',
      description: 'AE opens Slackbot from the Slack header. In one full-screen conversation, Slackbot researches the account, models pricing scenarios, builds the deck, gets approval, and publishes the quote to Org 62.',
      status: 'ready',
      estimatedTime: '~4 min',
      phases: [
        { label: '1 · Ask Slackbot',         desc: 'Open Slackbot from the header and pick a suggested prompt' },
        { label: '2 · Account Research',     desc: 'Slackbot surfaces account context and customer challenges, with sources' },
        { label: '3 · Pricing Scenarios',    desc: 'Three ranked scenarios, with details in a side canvas' },
        { label: '4 · Proposal & Approval',  desc: 'Generate the deck and send the approval request' },
        { label: '5 · Quote',                desc: 'Publish the approved quote to Org 62 from the chat' }
      ]
    },
    {
      id: '02',
      number: 'Flow 03',
      name: 'Quoting Flow: Existing Business',
      tagline: 'Renewal and Expansion',
      startUrl: 'index.html?flow=02',
      description: 'AE navigates to the Signals app and uses an agent to trigger a scenario for cross sell against renewal opportunity, sends to manager for review, generates a deal desk ticket and seamlessly converts the scenario to quote and publishes to Org 62.',
      status: 'ready',
      estimatedTime: '~5 min',
      phases: [
        { label: '1 · Opportunity Detection', desc: 'AE spots a live buying signal in the Signals tab and kicks off the proposal' },
        { label: '2 · Account Footprint',     desc: 'Agent pulls current contract, seat usage, and renewal date' },
        { label: '3 · Scenario Builder',      desc: 'Three pricing scenarios generated with approval tiers and win rates' },
        { label: '4 · Proposal Delivery',     desc: 'AE picks a scenario and generates the proposal deck' }
      ]
    },
    {
      id: '03',
      number: 'Flow 04',
      name: 'Quoting Flow — Early Renewal',
      tagline: '',
      description: 'AE triggers an early renewal for an existing customer. Assistant confirms the contract, surfaces the credit memo, auto-pings SOPs for the QST, and guides through billing and terms.',
      status: 'wip',
      estimatedTime: '~3 min',
      phases: [
        { label: '1 · Early Renewal Signal',  desc: 'Renewal opportunity flagged in the Home tab table' },
        { label: '2 · Contract Confirmation', desc: 'Agent confirms existing contract terms and credit memo' },
        { label: '3 · Billing & Terms',       desc: 'Guide through billing cycle and payment terms' }
      ]
    }
  ]

};
