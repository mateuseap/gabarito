// The exam pages are complete as written by the build: this only wires the theme button and the header and phone menu.
import '@originlabsbr/halora/tokens.css';
import '@originlabsbr/halora/base.css';
import '@originlabsbr/halora/components/button.css';
import '@originlabsbr/halora/components/header.css';
import './styles/brand.css';
import './styles/app.css';
import './styles/pagina.css';
import { initTheme } from '@originlabsbr/halora/theme';
import { initHeader } from '@originlabsbr/halora/header';
import { TEMA } from './moldura.js';

initTheme(TEMA);
initHeader({ selector: '.topo', className: 'rolou' });
