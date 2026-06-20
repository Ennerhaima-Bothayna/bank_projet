import React, { useState } from 'react';
import { accountAPI } from '../services/api';
import './CreateAccount.css';

const CreateAccount = ({ onAccountCreated }) => {
  const [formData, setFormData] = useState({
    cin: '',
    first_name: '',
    last_name: '',
    gender: '',
    date_of_birth: '',
    address: '',
    phone_number: '',
    operator: '',
    initial_deposit: ''
  });

  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    
    if (name === 'cin') {
      const alphanumericValue = value.replace(/[^a-zA-Z0-9]/g, '').toUpperCase();
      setFormData({
        ...formData,
        [name]: alphanumericValue
      });
    } else {
      setFormData({
        ...formData,
        [name]: value
      });
    }
  };

  const handleGenderChange = (gender) => {
    setFormData({
      ...formData,
      gender: gender
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage('');

    try {
      const response = await accountAPI.createFull(formData);
      setMessage('Compte créé avec succès!');
      setFormData({
        cin: '',
        first_name: '',
        last_name: '',
        gender: '',
        date_of_birth: '',
        address: '',
        phone_number: '',
        operator: '',
        initial_deposit: ''
      });
      
      if (onAccountCreated) {
        onAccountCreated();
      }
    } catch (err) {
      if (err.response?.data?.errors) {
        const errorMessages = Object.values(err.response.data.errors).flat();
        setMessage('Erreurs de validation: ' + errorMessages.join(', '));
      } else {
        setMessage('Erreur lors de la création du compte: ' + (err.response?.data?.message || err.message));
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="create-account-container">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <div className="create-account-card">
              <h2 className="form-title">Créer un Nouveau Compte</h2>
              
              <form onSubmit={handleSubmit}>
                <div className="row mb-3">

  <div className="col-md-8">
    <div className="form-group">
      <label className="form-label">Prénom :</label>
      <input
        type="text"
        name="first_name"
        value={formData.first_name}
        onChange={handleChange}
        className="form-control"
        required
      />
    </div>
  </div>


  <div className="col-md-4">
    <div className="form-group">
      
      <div className="gender-options">
        <label className="gender-option">
          <input
            type="radio"
            name="gender"
            value="male"
            checked={formData.gender === 'male'}
            onChange={() => handleGenderChange('male')}
            className="gender-input"
          />
          <span className="gender-label">Mr</span>
        </label>

        <label className="gender-option ms-3">
          <input
            type="radio"
            name="gender"
            value="female"
            checked={formData.gender === 'female'}
            onChange={() => handleGenderChange('female')}
            className="gender-input"
          />
          <span className="gender-label">Mlle</span>
        </label>
      </div>
    </div>
  </div>
</div>

                
                <div className="row mb-3">
                  <div className="col-12">
                    <div className="form-group">
                      <label className="form-label">Nom :</label>
                      <input
                        type="text"
                        name="last_name"
                        value={formData.last_name}
                        onChange={handleChange}
                        className="form-control"
                        required
                      />
                    </div>
                  </div>
                </div>

                
                <div className="row mb-3">
                  <div className="col-12">
                    <div className="form-group">
                      <label className="form-label">Date de Naissance :</label>
                      <input
                        type="date"
                        name="date_of_birth"
                        value={formData.date_of_birth}
                        onChange={handleChange}
                        className="form-control"
                        required
                      />
                    </div>
                  </div>
                </div>

                
                <div className="row mb-3">
                  <div className="col-12">
                    <div className="form-group">
                      <label className="form-label">CIN :</label>
                      <input
                        type="text"
                        name="cin"
                        value={formData.cin}
                        onChange={handleChange}
                        className="form-control"
                        maxLength={12}
                        placeholder="Entrez le CIN (lettres et chiffres)"
                        pattern="[A-Za-z0-9]+"
                        title="Le CIN ne doit contenir que des lettres et des chiffres"
                        required
                      />
                    </div>
                  </div>
                </div>

                
                <div className="row mb-3">
                  <div className="col-12">
                    <div className="form-group">
                      <label className="form-label">Adresse :</label>
                      <textarea
                        name="address"
                        value={formData.address}
                        onChange={handleChange}
                        className="form-control"
                        rows="3"
                        required
                      />
                    </div>
                  </div>
                </div>

                
                <div className="row mb-3">
                  <div className="col-md-8">
                    <div className="form-group">
                      <label className="form-label">Téléphone :</label>
                      <input
                        type="tel"
                        name="phone_number"
                        value={formData.phone_number}
                        onChange={handleChange}
                        className="form-control"
                        required
                      />
                    </div>
                  </div>
                  <div className="col-md-4">
                    <div className="form-group">
                      <label className="form-label">Opérateur :</label>
                      <select 
                        name="operator" 
                        value={formData.operator} 
                        onChange={handleChange}
                        className="form-select"
                        required
                      >
                        <option value="" >Sélectionner un opérateur </option>
                        <option value=""></option>
                        <option value="ORANGE">ORANGE</option>
                        <option value="IAM">IAM</option>
                        <option value="INWI">INWI</option>
                      </select>
                    </div>
                  </div>
                </div>

                
                <div className="row mb-4">
                  <div className="col-12">
                    <div className="form-group">
                      <label className="form-label">Dépôt Initial :</label>
                      <input
                        type="number"
                        name="initial_deposit"
                        value={formData.initial_deposit}
                        onChange={handleChange}
                        className="form-control"
                        min="0"
                        step="0.01"
                        placeholder="0.00"
                      />
                    </div>
                  </div>
                </div>

                
                <div className="row">
                  <div className="col-12">
                    <button 
                      type="submit" 
                      className="btn submit-btn w-100"
                      disabled={isLoading}
                    >
                      {isLoading ? (
                        <>
                          <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                          Création en cours...
                        </>
                      ) : (
                        'Créer le Compte'
                      )}
                    </button>
                  </div>
                </div>

               
                {message && (
                  <div className={`alert ${message.includes('Erreur') ? 'alert-danger' : 'alert-success'} mt-3`}>
                    {message}
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateAccount;