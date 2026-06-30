import theme from './theme.js';
import Logo from './Logo.jsx';
import defaults from './defaults.js';
import { REGISTRY } from '../../templates/index.jsx';

export default {
  id: 'blendable',
  name: 'Blendable',
  theme,
  Logo,
  defaults,
  templates: REGISTRY, // uses the shared theme-driven page templates
};
