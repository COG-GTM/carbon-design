/**
 * Copyright IBM Corp. 2016, 2025
 *
 * This source code is licensed under the Apache-2.0 license found in the
 * LICENSE file in the root directory of this source tree.
 */

import React, { useMemo, useRef, useState } from 'react';
import PropTypes from 'prop-types';
import { Calendar, Location, Time } from '@carbon/icons-react';
import { ClickableTile } from '../../components/Tile';
import Search from '../../components/Search';
import { ContentSwitcher } from '../../components/ContentSwitcher';
import { Switch } from '../../components/Switch';
import { Dropdown } from '../../components/Dropdown';
import {
  ComposedModal,
  ModalHeader,
  ModalBody,
  ModalFooter,
} from '../../components/ComposedModal';
import Button from '../../components/Button';
import ProgressBar from '../../components/ProgressBar';
import { DecadeMark, DecadeWordmark } from './DecadeLogo';
import { clients } from './clients';

const CONTACT_THRESHOLD_DAYS = 30;

const brl = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
  maximumFractionDigits: 0,
});

const sortOptions = [
  { id: 'balance', text: 'Highest balance' },
  { id: 'contact', text: 'Longest since contact' },
  { id: 'name', text: 'Name (A–Z)' },
];

const sorters = {
  balance: (a, b) => b.balance - a.balance,
  contact: (a, b) => b.daysSinceContact - a.daysSinceContact,
  name: (a, b) => a.name.localeCompare(b.name),
};

const needsContact = (client) =>
  client.daysSinceContact >= CONTACT_THRESHOLD_DAYS;

const initials = (name) =>
  name
    .split(' ')
    .map((part) => part[0])
    .join('');

function formatMeetingDate(daysFromNow) {
  const date = new Date();
  date.setDate(date.getDate() + daysFromNow);
  return date.toLocaleDateString('en-GB', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  });
}

function ClientCard({ client, onOpen }) {
  const overdue = needsContact(client);
  return (
    <ClickableTile
      className="decade-client-card"
      onClick={(event) => onOpen(client, event.currentTarget)}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          onOpen(client, event.currentTarget);
        }
      }}
      role="button"
      aria-label={`${client.name}, ${brl.format(client.balance)}, ${
        client.risk
      } risk, contacted ${client.daysSinceContact} days ago${
        overdue ? ', needs contact' : ''
      }`}>
      <div className="decade-client-card__top">
        <span className="decade-avatar">{initials(client.name)}</span>
        {overdue && (
          <span
            className="decade-dot"
            title={`Not contacted in ${client.daysSinceContact} days`}
            aria-label={`Not contacted in ${client.daysSinceContact} days`}
          />
        )}
      </div>
      <h3 className="decade-client-card__name">{client.name}</h3>
      <p className="decade-label">Total balance</p>
      <p className="decade-client-card__balance">
        {brl.format(client.balance)}
      </p>
      <div className="decade-client-card__footer">
        <span
          className={`decade-risk decade-risk--${client.risk.toLowerCase()}`}>
          {client.risk}
        </span>
        <span
          className={`decade-contact${overdue ? ' decade-contact--overdue' : ''}`}>
          Contacted {client.daysSinceContact}d ago
        </span>
      </div>
    </ClickableTile>
  );
}

const clientShape = PropTypes.shape({
  name: PropTypes.string.isRequired,
  balance: PropTypes.number.isRequired,
  risk: PropTypes.string.isRequired,
  daysSinceContact: PropTypes.number.isRequired,
  goals: PropTypes.arrayOf(
    PropTypes.shape({
      name: PropTypes.string,
      target: PropTypes.number,
      current: PropTypes.number,
    })
  ),
  nextMeeting: PropTypes.shape({
    daysFromNow: PropTypes.number,
    time: PropTypes.string,
    topic: PropTypes.string,
    place: PropTypes.string,
  }),
});

ClientCard.propTypes = {
  client: clientShape.isRequired,
  onOpen: PropTypes.func.isRequired,
};

function ClientDetail({ client, open, onClose, launcherButtonRef }) {
  const meeting = client.nextMeeting;
  return (
    <ComposedModal
      open={open}
      onClose={onClose}
      size="md"
      aria-label={client.name}
      launcherButtonRef={launcherButtonRef}
      className="decade-modal">
      <ModalHeader
        label={`${client.risk} risk · ${brl.format(client.balance)}`}
        title={client.name}
      />
      <ModalBody>
        {needsContact(client) && (
          <div className="decade-alert">
            <span className="decade-dot" aria-hidden="true" />
            Not contacted in {client.daysSinceContact} days
          </div>
        )}
        <p className="decade-label">Goals</p>
        <ul className="decade-goals">
          {client.goals.map((goal) => {
            const pct = Math.round((goal.current / goal.target) * 100);
            return (
              <li key={goal.name} className="decade-goal">
                <div className="decade-goal__head">
                  <span className="decade-goal__name">{goal.name}</span>
                  <span className="decade-goal__pct">{pct}%</span>
                </div>
                <ProgressBar
                  label={`${goal.name} progress`}
                  hideLabel
                  value={Math.min(pct, 100)}
                  size="small"
                  status={pct >= 100 ? 'finished' : 'active'}
                />
                <p className="decade-goal__amounts">
                  {brl.format(goal.current)} of {brl.format(goal.target)}
                </p>
              </li>
            );
          })}
        </ul>
        <p className="decade-label">Next meeting</p>
        {meeting ? (
          <div className="decade-meeting">
            <p className="decade-meeting__topic">{meeting.topic}</p>
            <p>
              <Calendar size={16} /> {formatMeetingDate(meeting.daysFromNow)}
            </p>
            <p>
              <Time size={16} /> {meeting.time}
            </p>
            <p>
              <Location size={16} /> {meeting.place}
            </p>
          </div>
        ) : (
          <div className="decade-meeting decade-meeting--empty">
            No meeting scheduled.
          </div>
        )}
      </ModalBody>
      <ModalFooter>
        <Button kind="secondary" onClick={onClose}>
          Close
        </Button>
        <Button kind="primary" onClick={onClose}>
          {meeting ? 'Message client' : 'Schedule meeting'}
        </Button>
      </ModalFooter>
    </ComposedModal>
  );
}

ClientDetail.propTypes = {
  client: clientShape.isRequired,
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  launcherButtonRef: PropTypes.shape({ current: PropTypes.any }),
};

export default function AdvisorDashboard() {
  const [query, setQuery] = useState('');
  const [view, setView] = useState('all');
  const [sort, setSort] = useState(sortOptions[0]);
  const [selected, setSelected] = useState(null);
  const [detailOpen, setDetailOpen] = useState(false);
  const launcherRef = useRef(null);

  const openClient = (client, launcher) => {
    launcherRef.current = launcher;
    setSelected(client);
    setDetailOpen(true);
  };

  const visible = useMemo(
    () =>
      clients
        .filter((c) => c.name.toLowerCase().includes(query.toLowerCase()))
        .filter((c) => view === 'all' || needsContact(c))
        .sort(sorters[sort.id]),
    [query, view, sort]
  );

  const totalAum = clients.reduce((sum, c) => sum + c.balance, 0);
  const overdueCount = clients.filter(needsContact).length;
  const upcoming = clients.filter(
    (c) => c.nextMeeting && c.nextMeeting.daysFromNow <= 7
  ).length;

  return (
    <div className="decade-dashboard">
      <header className="decade-header">
        <div className="decade-header__brand">
          <DecadeMark />
          <DecadeWordmark />
        </div>
        <nav className="decade-header__nav" aria-label="Main">
          <span className="decade-header__link decade-header__link--active">
            Clients
          </span>
          <span className="decade-header__link">Meetings</span>
          <span className="decade-header__link">Reports</span>
        </nav>
        <span className="decade-avatar decade-avatar--small">AS</span>
      </header>

      <main className="decade-main">
        <p className="decade-label">Advisor · Ana Souza</p>
        <h1 className="decade-title">Your clients</h1>

        <section className="decade-stats" aria-label="Summary">
          <div className="decade-stat">
            <p className="decade-label">Assets under advice</p>
            <p className="decade-stat__value">{brl.format(totalAum)}</p>
          </div>
          <div className="decade-stat">
            <p className="decade-label">Clients</p>
            <p className="decade-stat__value">{clients.length}</p>
          </div>
          <div className="decade-stat">
            <p className="decade-label">
              <span className="decade-dot" aria-hidden="true" /> Needs contact
            </p>
            <p className="decade-stat__value">{overdueCount}</p>
          </div>
          <div className="decade-stat">
            <p className="decade-label">Meetings next 7 days</p>
            <p className="decade-stat__value">{upcoming}</p>
          </div>
        </section>

        <section className="decade-toolbar" aria-label="Filters">
          <Search
            size="lg"
            labelText="Search clients"
            placeholder="Search clients"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            closeButtonLabelText="Clear search"
          />
          <ContentSwitcher
            size="lg"
            className="decade-switcher"
            selectedIndex={view === 'all' ? 0 : 1}
            onChange={({ name }) => setView(name)}>
            <Switch name="all" text="All clients" />
            <Switch name="overdue" text={`Needs contact (${overdueCount})`} />
          </ContentSwitcher>
          <Dropdown
            id="decade-sort"
            className="decade-sort"
            size="lg"
            titleText="Sort by"
            hideLabel
            label="Sort by"
            items={sortOptions}
            itemToString={(item) => (item ? item.text : '')}
            selectedItem={sort}
            onChange={({ selectedItem }) => setSort(selectedItem)}
          />
        </section>

        <p className="decade-legend">
          <span className="decade-dot" aria-hidden="true" /> Not contacted in{' '}
          {CONTACT_THRESHOLD_DAYS}+ days
        </p>

        {visible.length > 0 ? (
          <section className="decade-grid" aria-label="Clients">
            {visible.map((client) => (
              <ClientCard key={client.id} client={client} onOpen={openClient} />
            ))}
          </section>
        ) : (
          <p className="decade-empty">No clients match your search.</p>
        )}
      </main>

      {selected && (
        <ClientDetail
          client={selected}
          open={detailOpen}
          onClose={() => setDetailOpen(false)}
          launcherButtonRef={launcherRef}
        />
      )}
    </div>
  );
}
