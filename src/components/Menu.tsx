import {
  IonContent,
  IonIcon,
  IonItem,
  IonLabel,
  IonList,
  IonMenu,
  IonMenuToggle,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonAvatar,
} from '@ionic/react';
import { useLocation, useHistory } from 'react-router-dom';
import {
  homeOutline,
  homeSharp,
  logOutOutline,
  personOutline,
  listOutline,
  listSharp,
  cashSharp,
  cashOutline,
  trendingUpOutline
} from 'ionicons/icons';
import { logout } from '../services/authService';
import './Menu.css';

interface AppPage {
  url: string;
  iosIcon: string;
  mdIcon: string;
  title: string;
}

const appPages: AppPage[] = [
  {
    title: 'Inicio',
    url: '/',
    iosIcon: homeOutline,
    mdIcon: homeSharp
  },
  {
    title: 'Movimientos',
    url: '/movements',
    iosIcon: cashOutline,
    mdIcon: cashSharp
  },
  {
    title: 'Categorías',
    url: '/categories',
    iosIcon: listOutline,
    mdIcon: listSharp
  },
  {
    title: 'Metas',
    url: '/goals',
    iosIcon: trendingUpOutline,
    mdIcon: trendingUpOutline
  },
];

const Menu: React.FC = () => {
  const location = useLocation();
  const history = useHistory();

  const handleLogout = async () => {
    console.log('Logging out');
    await logout();
    history.replace('/login');
  };

  return (
    <IonMenu contentId="main-content" type="overlay">
      <IonHeader>
        <IonToolbar>
          <IonTitle>Menú</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent>
        <div className="menu-header">
          <IonAvatar className="menu-avatar">
            <IonIcon icon={personOutline} size="large" />
          </IonAvatar>
          <IonLabel className="menu-user-label">
            <h2>Finanzas Poli</h2>
            <p>Usuario</p>
          </IonLabel>
        </div>

        <IonList>
          {appPages.map((appPage, index) => {
            const isSelected = location.pathname === appPage.url;
            return (
              <IonMenuToggle key={index} autoHide={false}>
                <IonItem
                  className={isSelected ? 'selected' : ''}
                  routerLink={appPage.url}
                  routerDirection="none"
                  lines="none"
                  detail={false}
                >
                  <IonIcon
                    aria-hidden="true"
                    slot="start"
                    ios={appPage.iosIcon}
                    md={appPage.mdIcon}
                  />
                  <IonLabel>{appPage.title}</IonLabel>
                </IonItem>
              </IonMenuToggle>
            );
          })}
        </IonList>

        <IonList>
          <IonMenuToggle>
            <IonItem
              button
              onClick={handleLogout}
              lines="none"
              detail={false}
              className="logout-item"
            >
              <IonIcon
                aria-hidden="true"
                slot="start"
                icon={logOutOutline}
              />
              <IonLabel>Cerrar Sesión</IonLabel>
            </IonItem>
          </IonMenuToggle>
        </IonList>
      </IonContent>
    </IonMenu>
  );
};

export default Menu;
