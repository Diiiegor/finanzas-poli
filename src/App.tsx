import { IonApp, IonRouterOutlet, IonSplitPane, setupIonicReact } from '@ionic/react';
import { IonReactRouter } from '@ionic/react-router';
import { Route } from 'react-router-dom';
import Login from './pages/login/Login';
import ProtectedRoute from './components/ProtectedRoute';
import Menu from './components/Menu';
import Home from './pages/home/Home';
import Movements from './pages/movements/Movements';
import Categories from './pages/categories/Categories';
import Goals from './pages/goals/Goals';

/* Core CSS required for Ionic components to work properly */
import '@ionic/react/css/core.css';

/* Basic CSS for apps built with Ionic */
import '@ionic/react/css/normalize.css';
import '@ionic/react/css/structure.css';
import '@ionic/react/css/typography.css';

/* Optional CSS utils that can be commented out */
import '@ionic/react/css/padding.css';
import '@ionic/react/css/float-elements.css';
import '@ionic/react/css/text-alignment.css';
import '@ionic/react/css/text-transformation.css';
import '@ionic/react/css/flex-utils.css';
import '@ionic/react/css/display.css';

/**
 * Ionic Dark Mode
 * -----------------------------------------------------
 * For more info, please see:
 * https://ionicframework.com/docs/theming/dark-mode
 */
/* import '@ionic/react/css/palettes/dark.always.css'; */
 import '@ionic/react/css/palettes/dark.class.css'; 

/* Theme variables */
import './theme/variables.css';

setupIonicReact();

const App: React.FC = () => {
  return (
    <IonApp>
      <IonReactRouter>
        <IonRouterOutlet id="main">
          <Route path="/login" exact={true}>
            <Login />
          </Route>
          <ProtectedRoute>
            <IonSplitPane contentId="main-content">
              <Menu />
              <IonRouterOutlet id="main-content">
                <Route path="/" exact={true} component={Home} />
                <Route path="/movements" exact={true} component={Movements} />
                <Route path="/categories" exact={true} component={Categories} />
                <Route path="/goals" exact={true} component={Goals} />
              </IonRouterOutlet>
            </IonSplitPane>
          </ProtectedRoute>
        </IonRouterOutlet>
      </IonReactRouter>
    </IonApp>
  );
};

export default App;
