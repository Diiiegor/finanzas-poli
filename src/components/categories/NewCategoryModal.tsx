import React, { useState } from 'react';
import {
  IonModal,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonButtons,
  IonButton,
  IonContent,
  IonItem,
  IonLabel,
  IonInput,
  IonSelect,
  IonSelectOption,
  IonIcon,
} from '@ionic/react';
import { closeOutline } from 'ionicons/icons';
import './NewCategoryModal.css';

export interface NewCategoryData {
  name: string;
  type: 'income' | 'expense' | 'both';
}

interface NewCategoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: NewCategoryData) => Promise<boolean>;
}

const NewCategoryModal: React.FC<NewCategoryModalProps> = ({
  isOpen,
  onClose,
  onSave,
}) => {
  const [categoryName, setCategoryName] = useState<string>('');
  const [categoryType, setCategoryType] = useState<'income' | 'expense' | 'both'>('both');
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = async () => {
    const newErrors: { [key: string]: string } = {};

    if (!categoryName || categoryName.trim() === '') {
      newErrors.name = 'Debe ingresar un nombre para la categoría';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsSaving(true);
    const success = await onSave({
      name: categoryName.trim(),
      type: categoryType,
    });

    if (success) {
      handleClose();
    } else {
      setErrors({ name: 'Ya existe una categoría con este nombre' });
    }
    setIsSaving(false);
  };

  const handleClose = () => {
    setCategoryName('');
    setCategoryType('both');
    setErrors({});
    setIsSaving(false);
    onClose();
  };

  return (
    <IonModal isOpen={isOpen} onDidDismiss={handleClose}>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Nueva Categoría</IonTitle>
          <IonButtons slot="end">
            <IonButton onClick={handleClose}>
              <IonIcon icon={closeOutline} />
            </IonButton>
          </IonButtons>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding">
        <div className="modal-content">
          <IonItem className="form-item">
            <IonLabel position="stacked">Nombre de la categoría *</IonLabel>
            <IonInput
              type="text"
              value={categoryName}
              placeholder="Ej: Alimentos, Transporte, etc."
              onIonInput={(e) => {
                setCategoryName(e.detail.value!);
                setErrors({ ...errors, name: '' });
              }}
              className={errors.name ? 'error' : ''}
            />
            {errors.name && (
              <div className="error-message">{errors.name}</div>
            )}
          </IonItem>

          <IonItem className="form-item">
            <IonLabel position="stacked">Tipo *</IonLabel>
            <IonSelect
              value={categoryType}
              onIonChange={(e) => setCategoryType(e.detail.value)}
              interface="popover"
            >
              <IonSelectOption value="both">Ambos (Ingresos y Gastos)</IonSelectOption>
              <IonSelectOption value="income">Solo Ingresos</IonSelectOption>
              <IonSelectOption value="expense">Solo Gastos</IonSelectOption>
            </IonSelect>
          </IonItem>

          <div className="modal-actions">
            <IonButton
              expand="block"
              color="primary"
              onClick={handleSave}
              disabled={isSaving}
              className="save-button"
            >
              {isSaving ? 'Guardando...' : 'Guardar'}
            </IonButton>
            <IonButton
              expand="block"
              fill="outline"
              onClick={handleClose}
              disabled={isSaving}
              className="cancel-button"
            >
              Cancelar
            </IonButton>
          </div>
        </div>
      </IonContent>
    </IonModal>
  );
};

export default NewCategoryModal;

