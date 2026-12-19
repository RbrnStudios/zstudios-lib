import '@fortawesome/fontawesome-free/css/all.min.css';
import MenuUI from './components/MenuUI/MenuUI';
import { DevLauncher } from './DevLauncher';
import { isEnvBrowser } from './utils/nuiEvents';

export default function App() {
  return (
    <>
      <MenuUI />
      {isEnvBrowser() && <DevLauncher />}
    </>
  );
}
