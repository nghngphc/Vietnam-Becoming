import { useApp } from './lib/app';
import { BecomingMap } from './components/BecomingMap';
import { Collective } from './components/Collective';
import { Future } from './components/Future';
import { Journey } from './components/Journey';
import { Library } from './components/Library';

/**
 * Routes (hash, so every screen is a shareable deep link on any static host):
 *   #/                         opening
 *   #/w/<world>/<screen>       a screen of an Ideal World (imagine|vision|happening|numbers|people|becoming)
 *   #/final/1                  the final chapter
 *   #/future[/<world>]         The Future I Believe In (+ card)
 *   #/map[/<world>]            The Becoming Map
 *   #/library[/<project>]      The Impact Library
 *   #/collective               collective view
 * Query: ?lang=en|vi  ?mode=exhibition|collective  ?world=<id> (loop one chapter)  ?motion=off
 */
export default function App() {
  const { route, mode } = useApp();
  if (mode === 'collective' || route[0] === 'collective') return <Collective />;
  if (route[0] === 'map') return <BecomingMap />;
  if (route[0] === 'library') return <Library />;
  if (route[0] === 'future') return <Future />;
  return <Journey />;
}
