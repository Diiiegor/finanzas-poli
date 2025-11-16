import React, { useState, useEffect } from 'react';
import {
  IonContent,
  IonPage,
  IonItem,
  IonInput,
  IonButton,
  IonAlert,
  IonCard,
  IonCardContent,
  IonIcon,
} from '@ionic/react';
import { peopleOutline} from 'ionicons/icons';
import { useHistory } from 'react-router-dom';
import { createOrValidateUser } from '../../services/authService';
import './Login.css';

const Login: React.FC = () => {


  useEffect(() => {
    console.log('Login mounted');
  }, []);

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showError, setShowError] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const history = useHistory();

  const handleLogin = async () => {
    if (!username.trim() || !password.trim()) {
      setErrorMessage('Por favor, ingrese un nombre de usuario y contraseña');
      setShowError(true);
      return;
    }

    setIsLoading(true);
    try {
      const success = await createOrValidateUser(username.trim(), password);
      
      if (success) {
        window.location.href = '/';
      } else {
        setErrorMessage('Nombre de usuario o contraseña inválidos');
        setShowError(true);
      }
    } catch {
      setErrorMessage('Ocurrió un error. Por favor, intente nuevamente.');
      setShowError(true);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleLogin();
    }
  };

  return (
    <IonPage>
        
      <IonContent fullscreen className="ion-padding">
        <div className="login-container">
          <div className="login-icon-container">
            <IonIcon icon={peopleOutline} className="login-icon" />
          </div>
          <IonCard>
            <IonCardContent>
              <IonItem>
                <IonInput
                  type="text"
                  label='Nombre de usuario'
                  value={username}
                  placeholder="Ingrese su nombre de usuario"
                  labelPlacement="floating"
                  fill="outline"
                  onIonInput={(e) => setUsername(e.detail.value!)}
                  onKeyPress={handleKeyPress}
                  disabled={isLoading}
                />
              </IonItem>
              
              <IonItem> 
                <IonInput
                  label='Contraseña'
                  type="password"
                  value={password}
                  placeholder="Ingrese su contraseña"
                  labelPlacement="floating"
                  fill="outline"
                  onIonInput={(e) => setPassword(e.detail.value!)}
                  onKeyPress={handleKeyPress}
                  disabled={isLoading}
                />
              </IonItem>

              <IonButton
                expand="block"
                onClick={handleLogin}
                disabled={isLoading}
                className="ion-margin-top"
              >
                {isLoading ? 'Iniciando sesión...' : 'Iniciar sesión'}
              </IonButton>
            </IonCardContent>
          </IonCard>
        </div>

        <IonAlert
          isOpen={showError}
          onDidDismiss={() => setShowError(false)}
          header="Error"
          message={errorMessage}
          buttons={['OK']}
        />
      </IonContent>
    </IonPage>
  );
};

export default Login;

