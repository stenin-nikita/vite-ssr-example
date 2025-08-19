import { StrictMode } from 'react';
import { hydrateRoot } from 'react-dom/client';

import './index.css';

import { Root } from './app';

hydrateRoot(
  document,
  <StrictMode>
    <Root />
  </StrictMode>
);
