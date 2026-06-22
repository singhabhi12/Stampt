import { useApp } from './state/AppContext.jsx';
import { useIsDesktop } from './state/AppContext.jsx';

import Home from './screens/Home.jsx';
import StampsGallery from './screens/StampsGallery.jsx';
import Profile from './screens/Profile.jsx';
import Capture from './screens/Capture.jsx';
import InkThemePicker from './screens/InkThemePicker.jsx';
import Stage1Result from './screens/Stage1Result.jsx';
import FinalStamp from './screens/FinalStamp.jsx';
import CollectionAlbum from './screens/CollectionAlbum.jsx';
import StampDetail from './screens/StampDetail.jsx';
import DesktopSidebar from './components/DesktopSidebar.jsx';

const SCREENS = {
  home: Home,
  stamps: StampsGallery,
  profile: Profile,
  capture: Capture,
  ink: InkThemePicker,
  stage1: Stage1Result,
  final: FinalStamp,
  album: CollectionAlbum,
  detail: StampDetail,
};

function PerfSpine() {
  return (
    <div style={{
      width: 9, flexShrink: 0, background: '#1C1810',
      backgroundImage: 'radial-gradient(circle at 50% 50%, #EDE5D0 3.5px, transparent 4px)',
      backgroundSize: '9px 16px', backgroundPosition: 'center 8px', backgroundRepeat: 'repeat-y',
    }} />
  );
}

export default function App() {
  const { screen } = useApp();
  const isDesktop = useIsDesktop();
  const Screen = SCREENS[screen.name] || Home;

  if (isDesktop) {
    return (
      <div className="app-desktop">
        <DesktopSidebar />
        <PerfSpine />
        <main className="app-main">
          <Screen key={screen.name + JSON.stringify(screen.params)} {...screen.params} />
        </main>
      </div>
    );
  }

  return (
    <div className="app-container">
      <Screen key={screen.name + JSON.stringify(screen.params)} {...screen.params} />
    </div>
  );
}
