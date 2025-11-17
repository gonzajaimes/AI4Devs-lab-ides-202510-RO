import React, { useState, FormEvent, ChangeEvent } from 'react';
import './AddCandidate.css';

interface FormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  education: string;
  experience: string;
  cvFile: File | null;
}

interface FormErrors {
  firstName?: string;
  lastName?: string;
  email?: string;
  cvFile?: string;
}

const AddCandidate: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    education: '',
    experience: '',
    cvFile: null
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  // Validación de email
  const isValidEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  // Validación de archivo
  const isValidFile = (file: File | null): boolean => {
    if (!file) return true; // Archivo opcional
    const allowedExtensions = ['pdf', 'docx', 'doc'];
    const fileExtension = file.name.split('.').pop()?.toLowerCase();
    return allowedExtensions.includes(fileExtension || '');
  };

  // Manejar cambios en inputs de texto
  const handleInputChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Limpiar error del campo cuando el usuario escribe
    if (errors[name as keyof FormErrors]) {
      setErrors(prev => ({
        ...prev,
        [name]: undefined
      }));
    }
  };

  // Manejar cambio de archivo
  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    setFormData(prev => ({
      ...prev,
      cvFile: file
    }));
    // Limpiar error de archivo
    if (errors.cvFile) {
      setErrors(prev => ({
        ...prev,
        cvFile: undefined
      }));
    }
  };

  // Validar formulario
  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.firstName.trim()) {
      newErrors.firstName = 'El nombre es obligatorio';
    }

    if (!formData.lastName.trim()) {
      newErrors.lastName = 'El apellido es obligatorio';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'El email es obligatorio';
    } else if (!isValidEmail(formData.email)) {
      newErrors.email = 'El formato del email no es válido';
    }

    if (formData.cvFile && !isValidFile(formData.cvFile)) {
      newErrors.cvFile = 'Solo se permiten archivos PDF o DOCX';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Limpiar formulario
  const resetForm = () => {
    setFormData({
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      address: '',
      education: '',
      experience: '',
      cvFile: null
    });
    setErrors({});
    // Limpiar input de archivo
    const fileInput = document.getElementById('cvFile') as HTMLInputElement;
    if (fileInput) {
      fileInput.value = '';
    }
  };

  // Manejar envío del formulario
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    // Limpiar mensajes previos
    setSuccessMessage('');
    setErrorMessage('');

    // Validar formulario
    if (!validateForm()) {
      return;
    }

    setLoading(true);

    try {
      // Crear FormData para enviar archivo
      const submitData = new FormData();
      submitData.append('firstName', formData.firstName.trim());
      submitData.append('lastName', formData.lastName.trim());
      submitData.append('email', formData.email.trim());
      submitData.append('phone', formData.phone.trim());
      submitData.append('address', formData.address.trim());
      submitData.append('education', formData.education.trim());
      submitData.append('experience', formData.experience.trim());
      
      if (formData.cvFile) {
        submitData.append('cvFile', formData.cvFile);
      }

      const response = await fetch('http://localhost:3010/api/candidates', {
        method: 'POST',
        body: submitData
      });

      const data = await response.json();

      if (response.ok) {
        setSuccessMessage(data.message || 'Candidato creado exitosamente');
        resetForm();
        // Scroll al mensaje de éxito
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        setErrorMessage(data.message || 'Error al crear el candidato');
      }
    } catch (error) {
      console.error('Error al enviar formulario:', error);
      setErrorMessage('Error de conexión. No se pudo conectar con el servidor.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="add-candidate-container">
      <div className="add-candidate-card">
        <h1>Añadir Candidato</h1>

        {/* Mensaje de éxito */}
        {successMessage && (
          <div className="alert alert-success">
            {successMessage}
          </div>
        )}

        {/* Mensaje de error general */}
        {errorMessage && (
          <div className="alert alert-error">
            {errorMessage}
          </div>
        )}

        <form onSubmit={handleSubmit} className="candidate-form">
          {/* Primera fila: Nombre y Apellido */}
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="firstName">
                Nombre <span className="required">*</span>
              </label>
              <input
                type="text"
                id="firstName"
                name="firstName"
                value={formData.firstName}
                onChange={handleInputChange}
                className={errors.firstName ? 'error' : ''}
                disabled={loading}
              />
              {errors.firstName && (
                <span className="error-message">{errors.firstName}</span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="lastName">
                Apellido <span className="required">*</span>
              </label>
              <input
                type="text"
                id="lastName"
                name="lastName"
                value={formData.lastName}
                onChange={handleInputChange}
                className={errors.lastName ? 'error' : ''}
                disabled={loading}
              />
              {errors.lastName && (
                <span className="error-message">{errors.lastName}</span>
              )}
            </div>
          </div>

          {/* Segunda fila: Email y Teléfono */}
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="email">
                Email <span className="required">*</span>
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                className={errors.email ? 'error' : ''}
                disabled={loading}
              />
              {errors.email && (
                <span className="error-message">{errors.email}</span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="phone">Teléfono</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                disabled={loading}
              />
            </div>
          </div>

          {/* Dirección */}
          <div className="form-group full-width">
            <label htmlFor="address">Dirección</label>
            <input
              type="text"
              id="address"
              name="address"
              value={formData.address}
              onChange={handleInputChange}
              disabled={loading}
            />
          </div>

          {/* Educación */}
          <div className="form-group full-width">
            <label htmlFor="education">Educación</label>
            <textarea
              id="education"
              name="education"
              value={formData.education}
              onChange={handleInputChange}
              rows={4}
              disabled={loading}
            />
          </div>

          {/* Experiencia */}
          <div className="form-group full-width">
            <label htmlFor="experience">Experiencia</label>
            <textarea
              id="experience"
              name="experience"
              value={formData.experience}
              onChange={handleInputChange}
              rows={4}
              disabled={loading}
            />
          </div>

          {/* Archivo CV */}
          <div className="form-group full-width">
            <label htmlFor="cvFile">
              CV (PDF o DOCX)
            </label>
            <input
              type="file"
              id="cvFile"
              name="cvFile"
              accept=".pdf,.doc,.docx"
              onChange={handleFileChange}
              className={errors.cvFile ? 'error' : ''}
              disabled={loading}
            />
            {errors.cvFile && (
              <span className="error-message">{errors.cvFile}</span>
            )}
            {formData.cvFile && (
              <p className="file-info">
                Archivo seleccionado: {formData.cvFile.name}
              </p>
            )}
          </div>

          {/* Botones */}
          <div className="form-actions">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={resetForm}
              disabled={loading}
            >
              Limpiar
            </button>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={loading}
            >
              {loading ? 'Enviando...' : 'Crear Candidato'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddCandidate;