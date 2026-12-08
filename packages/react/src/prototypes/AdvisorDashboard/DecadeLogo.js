/**
 * Copyright IBM Corp. 2016, 2025
 *
 * This source code is licensed under the Apache-2.0 license found in the
 * LICENSE file in the root directory of this source tree.
 */

import React from 'react';

export const DecadeMark = () => (
  <svg width="28" height="28" viewBox="0 0 28 28" aria-hidden="true">
    <circle
      cx="14"
      cy="14"
      r="13"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    />
    <path
      d="M9 8h4.5a6 6 0 0 1 0 12H9z"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    />
    <circle cx="14" cy="14" r="1.6" fill="#B8795F" />
  </svg>
);

export const DecadeWordmark = () => (
  <span className="decade-wordmark" aria-label="Decade">
    Decade
  </span>
);
