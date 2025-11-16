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
  IonTextarea,
  IonPopover,
} from '@ionic/react';
import { closeOutline, calendarOutline } from 'ionicons/icons';
import './NewGoalModal.css';

export interface NewGoalData {
  name: string;
  description?: string;
  targetAmount: number;
  type: 'income' | 'expense';
  startDate: string;
  endDate?: string;
}

interface NewGoalModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: NewGoalData) => Promise<boolean>;
}

const NewGoalModal: React.FC<NewGoalModalProps> = ({
  isOpen,
  onClose,
  onSave,
}) => {
  const [goalName, setGoalName] = useState<string>('');
  const [description, setDescription] = useState<string>('');
  const [targetAmount, setTargetAmount] = useState<string>('');
  const [goalType, setGoalType] = useState<'income' | 'expense'>('expense');
  const [startDate, setStartDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [endDate, setEndDate] = useState<string>('');
  const [showStartDatePicker, setShowStartDatePicker] = useState(false);
  const [showEndDatePicker, setShowEndDatePicker] = useState(false);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = async () => {
    const newErrors: { [key: string]: string } = {};

    if (!goalName || goalName.trim() === '') {
      newErrors.name = 'Debe ingresar un nombre para la meta';
    }

    if (!targetAmount || parseFloat(targetAmount) <= 0) {
      newErrors.targetAmount = 'Debe ingresar un monto objetivo válido';
    }

    if (!startDate) {
      newErrors.startDate = 'Debe seleccionar una fecha de inicio';
    }

    if (endDate && new Date(endDate) < new Date(startDate)) {
      newErrors.endDate = 'La fecha límite debe ser posterior a la fecha de inicio';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsSaving(true);
    const success = await onSave({
      name: goalName.trim(),
      description: description.trim() || undefined,
      targetAmount: parseFloat(targetAmount),
      type: goalType,
      startDate,
      endDate: endDate || undefined,
    });

    if (success) {
      handleClose();
    }
    setIsSaving(false);
  };

  const handleClose = () => {
    setGoalName('');
    setDescription('');
    setTargetAmount('');
    setGoalType('expense');
    setStartDate(new Date().toISOString().split('T')[0]);
    setEndDate('');
    setErrors({});
    setIsSaving(false);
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
          <IonTitle>Nueva Meta</IonTitle>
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
            <IonLabel position="stacked">Nombre de la meta *</IonLabel>
            <IonInput
              type="text"
              value={goalName}
              placeholder="Ej: Ahorrar para vacaciones"
              onIonInput={(e) => {
                setGoalName(e.detail.value!);
                setErrors({ ...errors, name: '' });
              }}
              className={errors.name ? 'error' : ''}
            />
            {errors.name && (
              <div className="error-message">{errors.name}</div>
            )}
          </IonItem>

          <IonItem className="form-item">
            <IonLabel position="stacked">Descripción (opcional)</IonLabel>
            <IonTextarea
              value={description}
              placeholder="Agregar descripción"
              rows={3}
              onIonInput={(e) => setDescription(e.detail.value!)}
            />
          </IonItem>

          <IonItem className="form-item">
            <IonLabel position="stacked">Tipo *</IonLabel>
            <IonSelect
              value={goalType}
              onIonChange={(e) => setGoalType(e.detail.value)}
              interface="popover"
            >
              <IonSelectOption value="income">Ingreso</IonSelectOption>
              <IonSelectOption value="expense">Gasto (ahorro)</IonSelectOption>
            </IonSelect>
          </IonItem>

          <IonItem className="form-item">
            <IonLabel position="stacked">Monto objetivo *</IonLabel>
            <IonInput
              type="number"
              value={targetAmount}
              placeholder="0.00"
              onIonInput={(e) => {
                setTargetAmount(e.detail.value!);
                setErrors({ ...errors, targetAmount: '' });
              }}
              className={errors.targetAmount ? 'error' : ''}
            />
            {errors.targetAmount && (
              <div className="error-message">{errors.targetAmount}</div>
            )}
          </IonItem>

          <IonItem className="form-item">
            <IonLabel position="stacked">Fecha de inicio *</IonLabel>
            <IonButton
              fill="outline"
              expand="block"
              onClick={() => setShowStartDatePicker(true)}
              className={errors.startDate ? 'error' : ''}
            >
              <IonIcon icon={calendarOutline} slot="start" />
              {startDate ? formatDate(startDate) : 'Seleccionar fecha'}
            </IonButton>
            {errors.startDate && (
              <div className="error-message">{errors.startDate}</div>
            )}
            <IonPopover
              isOpen={showStartDatePicker}
              onDidDismiss={() => setShowStartDatePicker(false)}
              alignment="center"
              className="date-picker-popover"
            >
              <IonDatetime
                className="date-picker-datetime"
                presentation="date"
                value={startDate}
                onIonChange={(e) => {
                  const selectedDate = e.detail.value as string;
                  if (selectedDate) {
                    const formattedDate = selectedDate.split('T')[0];
                    setStartDate(formattedDate);
                    setErrors({ ...errors, startDate: '' });
                  }
                  setShowStartDatePicker(false);
                }}
              />
            </IonPopover>
          </IonItem>

          <IonItem className="form-item">
            <IonLabel position="stacked">Fecha límite (opcional)</IonLabel>
            <IonButton
              fill="outline"
              expand="block"
              onClick={() => setShowEndDatePicker(true)}
              className={errors.endDate ? 'error' : ''}
            >
              <IonIcon icon={calendarOutline} slot="start" />
              {endDate ? formatDate(endDate) : 'Seleccionar fecha'}
            </IonButton>
            {errors.endDate && (
              <div className="error-message">{errors.endDate}</div>
            )}
            <IonPopover
              isOpen={showEndDatePicker}
              onDidDismiss={() => setShowEndDatePicker(false)}
              alignment="center"
              className="date-picker-popover"
            >
              <IonDatetime
                className="date-picker-datetime"
                presentation="date"
                value={endDate}
                min={startDate}
                onIonChange={(e) => {
                  const selectedDate = e.detail.value as string;
                  if (selectedDate) {
                    const formattedDate = selectedDate.split('T')[0];
                    setEndDate(formattedDate);
                    setErrors({ ...errors, endDate: '' });
                  }
                  setShowEndDatePicker(false);
                }}
              />
            </IonPopover>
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

export default NewGoalModal;

