import theme from './theme.js';
import Logo from './Logo.jsx';
import defaults from './defaults.js';
import { REGISTRY } from '../../templates/index.jsx';

export default {
  id: 'acme',
  name: 'Acme',
  theme,
  Logo,
  defaults,
  templates: REGISTRY, // reuses the shared theme-driven page templates
};
