import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Button from '../../components/Button/Button.jsx';
import TextField from '../../components/TextField/TextField.jsx';
import AuthLayout from '../../components/AuthLayout/AuthLayout.jsx';
import styles from './ForgotPasswordPage.module.css';

const STEP_CONTENT = {
  email: {
    title: 'Mot de passe oublié',
    subtitle: "Indique ton e-mail, on t'envoie un mot de passe temporaire.",
  },
  code: {
    title: 'Mot de passe temporaire',
    subtitle: 'Entre le mot de passe temporaire reçu par e-mail.',
  },
  reset: {
    title: 'Nouveau mot de passe',
    subtitle: 'Choisis un nouveau mot de passe pour ton compte.',
  },
  done: {
    title: 'Mot de passe mis à jour',
    subtitle: 'Tu peux maintenant te connecter avec ton nouveau mot de passe.',
  },
};

function ForgotPasswordPage() {
  const navigate = useNavigate();
  const [step, setStep] = useState('email');
  const [form, setForm] = useState({
    email: '',
    tempPassword: '',
    newPassword: '',
    confirmNewPassword: '',
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleEmailSubmit = (event) => {
    event.preventDefault();
    // TODO: appeler l'API pour envoyer un mot de passe temporaire par e-mail
    setStep('code');
  };

  const handleCodeSubmit = (event) => {
    event.preventDefault();
    // TODO: vérifier le mot de passe temporaire auprès de l'API
    setStep('reset');
  };

  const handleResetSubmit = (event) => {
    event.preventDefault();
    // TODO: envoyer le nouveau mot de passe à l'API
    setStep('done');
  };

  const { title, subtitle } = STEP_CONTENT[step];

  return (
    <AuthLayout title={title} subtitle={subtitle}>
      {step === 'email' && (
        <form className={styles.form} onSubmit={handleEmailSubmit}>
          <TextField
            label="E-mail"
            id="email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            placeholder="sofia.martin@mail.fr"
            required
          />
          <Button type="submit" fullWidth>
            Envoyer le mot de passe temporaire
          </Button>
        </form>
      )}

      {step === 'code' && (
        <form className={styles.form} onSubmit={handleCodeSubmit}>
          <TextField
            label="Mot de passe temporaire"
            id="tempPassword"
            name="tempPassword"
            type="password"
            value={form.tempPassword}
            onChange={handleChange}
            placeholder="Reçu par e-mail"
            required
          />
          <Button type="submit" fullWidth>
            Valider
          </Button>
        </form>
      )}

      {step === 'reset' && (
        <form className={styles.form} onSubmit={handleResetSubmit}>
          <TextField
            label="Nouveau mot de passe"
            id="newPassword"
            name="newPassword"
            type="password"
            value={form.newPassword}
            onChange={handleChange}
            placeholder="••••••••"
            required
          />
          <TextField
            label="Confirmer le mot de passe"
            id="confirmNewPassword"
            name="confirmNewPassword"
            type="password"
            value={form.confirmNewPassword}
            onChange={handleChange}
            placeholder="••••••••"
            required
          />
          <Button type="submit" fullWidth>
            Enregistrer le nouveau mot de passe
          </Button>
        </form>
      )}

      {step === 'done' && (
        <Button type="button" fullWidth onClick={() => navigate('/login')}>
          Se connecter
        </Button>
      )}

      {step === 'email' && (
        <p className={styles.backLink}>
          Tu te souviens de ton mot de passe ? <Link to="/login" className={styles.link}>Se connecter</Link>
        </p>
      )}
    </AuthLayout>
  );
}

export default ForgotPasswordPage;
