/**
 * Copyright IBM Corp. 2016, 2025
 *
 * This source code is licensed under the Apache-2.0 license found in the
 * LICENSE file in the root directory of this source tree.
 */

// Fictional sample data for the advisor dashboard prototype.
export const clients = [
  {
    id: 'c1',
    name: 'Helena Prado',
    balance: 4820000,
    risk: 'Moderate',
    daysSinceContact: 12,
    goals: [
      { name: 'Retirement at 60', target: 6000000, current: 4100000 },
      { name: 'Beach house in Paraty', target: 1200000, current: 720000 },
    ],
    nextMeeting: {
      daysFromNow: 6,
      time: '10:00',
      topic: 'Quarterly portfolio review',
      place: 'Video call',
    },
  },
  {
    id: 'c2',
    name: 'Rafael Monteiro',
    balance: 12350000,
    risk: 'Aggressive',
    daysSinceContact: 41,
    goals: [
      { name: 'Seed fund for new venture', target: 3000000, current: 2250000 },
      { name: 'Family trust', target: 10000000, current: 8100000 },
    ],
    nextMeeting: null,
  },
  {
    id: 'c3',
    name: 'Beatriz Almeida',
    balance: 1940000,
    risk: 'Conservative',
    daysSinceContact: 5,
    goals: [
      { name: 'Emergency reserve', target: 300000, current: 300000 },
      { name: "Children's university", target: 900000, current: 410000 },
    ],
    nextMeeting: {
      daysFromNow: 2,
      time: '15:30',
      topic: 'Fixed income rebalancing',
      place: 'Office, Faria Lima',
    },
  },
  {
    id: 'c4',
    name: 'Lucas Ferreira',
    balance: 760000,
    risk: 'Moderate',
    daysSinceContact: 33,
    goals: [{ name: 'First apartment', target: 650000, current: 280000 }],
    nextMeeting: null,
  },
  {
    id: 'c5',
    name: 'Marina Costa',
    balance: 8410000,
    risk: 'Moderate',
    daysSinceContact: 18,
    goals: [
      { name: 'Retirement income', target: 9000000, current: 7300000 },
      { name: 'Sabbatical year', target: 500000, current: 450000 },
    ],
    nextMeeting: {
      daysFromNow: 14,
      time: '09:00',
      topic: 'Estate planning',
      place: 'Video call',
    },
  },
  {
    id: 'c6',
    name: 'Thiago Ribeiro',
    balance: 3075000,
    risk: 'Aggressive',
    daysSinceContact: 64,
    goals: [
      { name: 'Early retirement at 50', target: 7000000, current: 2900000 },
    ],
    nextMeeting: null,
  },
  {
    id: 'c7',
    name: 'Carolina Duarte',
    balance: 15600000,
    risk: 'Conservative',
    daysSinceContact: 2,
    goals: [
      { name: 'Philanthropy fund', target: 2000000, current: 1150000 },
      { name: 'Wealth preservation', target: 15000000, current: 13900000 },
    ],
    nextMeeting: {
      daysFromNow: 9,
      time: '11:00',
      topic: 'Philanthropy fund setup',
      place: 'Office, Leblon',
    },
  },
  {
    id: 'c8',
    name: 'Gustavo Nunes',
    balance: 2210000,
    risk: 'Moderate',
    daysSinceContact: 29,
    goals: [{ name: 'Business expansion', target: 1500000, current: 640000 }],
    nextMeeting: {
      daysFromNow: 21,
      time: '16:00',
      topic: 'Credit line options',
      place: 'Phone',
    },
  },
  {
    id: 'c9',
    name: 'Isabela Rocha',
    balance: 540000,
    risk: 'Conservative',
    daysSinceContact: 47,
    goals: [{ name: 'Master’s abroad', target: 400000, current: 190000 }],
    nextMeeting: null,
  },
];
