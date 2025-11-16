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
  IonDatetime,
  IonIcon,
  IonPopover,
} from '@ionic/react';
import { closeOutline, calendarOutline } from 'ionicons/icons';
import './NewMovementModal.css';

export interface NewMovementData {
  type: 'income' | 'expense';
  category: string;
  date: string;
  amount?: number;
  description?: string;
}

interface NewMovementModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: NewMovementData) => void;
  categories: string[];
}

const NewMovementModal: React.FC<NewMovementModalProps> = ({
  isOpen,
  onClose,
  onSave,
  categories,
}) => {
  const [movementType, setMovementType] = useState<'income' | 'expense'>('expense');
  const [category, setCategory] = useState<string>('');
  const [date, setDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [amount, setAmount] = useState<string>('');
  const [description, setDescription] = useState<string>('');
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const handleSave = () => {
    const newErrors: { [key: string]: string } = {};

    if (!category) {
      newErrors.category = 'Debe seleccionar una categoría';
    }

    if (!date) {
      newErrors.date = 'Debe seleccionar una fecha';
    }

    if (!amount || parseFloat(amount) <= 0) {
      newErrors.amount = 'Debe ingresar un monto válido';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const movementData: NewMovementData = {
      type: movementType,
      category,
      date,
      amount: parseFloat(amount),
      description: description || undefined,
    };

    onSave(movementData);
    handleClose();
  };

  const handleClose = () => {
    setMovementType('expense');
    setCategory('');
    setDate(new Date().toISOString().split('T')[0]);
    setAmount('');
    setDescription('');
    setErrors({});
    onClose();
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-CO', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    });
  };

  return (
    <IonModal isOpen={isOpen} onDidDismiss={handleClose}>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Nuevo Movimiento</IonTitle>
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
            <IonLabel position="stacked">Tipo de Movimiento *</IonLabel>
            <IonSelect
              value={movementType}
              onIonChange={(e) => setMovementType(e.detail.value)}
              interface="popover"
            >
              <IonSelectOption value="income">Ingreso</IonSelectOption>
              <IonSelectOption value="expense">Gasto</IonSelectOption>
            </IonSelect>
          </IonItem>

          <IonItem className="form-item">
            <IonLabel position="stacked">Categoría *</IonLabel>
            <IonSelect
              value={category}
              placeholder="Seleccionar categoría"
              onIonChange={(e) => {
                setCategory(e.detail.value);
                setErrors({ ...errors, category: '' });
              }}
              interface="popover"
              className={errors.category ? 'error' : ''}
            >
              {categories.map((cat) => (
                <IonSelectOption key={cat} value={cat}>
                  {cat}
                </IonSelectOption>
              ))}
            </IonSelect>
            {errors.category && (
              <div className="error-message">{errors.category}</div>
            )}
          </IonItem>

          <IonItem className="form-item">
            <IonLabel position="stacked">Fecha *</IonLabel>
            <IonButton
              fill="outline"
              expand="block"
              onClick={() => setShowDatePicker(true)}
              className={errors.date ? 'error' : ''}
            >
              <IonIcon icon={calendarOutline} slot="start" />
              {date ? formatDate(date) : 'Seleccionar fecha'}
            </IonButton>
            {errors.date && (
              <div className="error-message">{errors.date}</div>
            )}
            <IonPopover
              isOpen={showDatePicker}
              onDidDismiss={() => setShowDatePicker(false)}
              alignment="center"
              className="date-picker-popover"
            >
              <IonDatetime
                className="date-picker-datetime"
                presentation="date"
                value={date}
                onIonChange={(e) => {
                  const selectedDate = e.detail.value as string;
                  if (selectedDate) {
                    const formattedDate = selectedDate.split('T')[0];
                    setDate(formattedDate);
                    setErrors({ ...errors, date: '' });
                  }
                  setShowDatePicker(false);
                }}
              />
            </IonPopover>
          </IonItem>

          <IonItem className="form-item">
            <IonLabel position="stacked">Monto *</IonLabel>
            <IonInput
              type="number"
              value={amount}
              placeholder="0.00"
              onIonInput={(e) => {
                setAmount(e.detail.value!);
                setErrors({ ...errors, amount: '' });
              }}
              className={errors.amount ? 'error' : ''}
            />
            {errors.amount && (
              <div className="error-message">{errors.amount}</div>
            )}
          </IonItem>

          <IonItem className="form-item">
            <IonLabel position="stacked">Descripción (opcional)</IonLabel>
            <IonInput
              type="text"
              value={description}
              placeholder="Agregar descripción"
              onIonInput={(e) => setDescription(e.detail.value!)}
            />
          </IonItem>

          <div className="modal-actions">
            <IonButton
              expand="block"
              color="primary"
              onClick={handleSave}
              className="save-button"
            >
              Guardar
            </IonButton>
            <IonButton
              expand="block"
              fill="outline"
              onClick={handleClose}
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

export default NewMovementModal;

