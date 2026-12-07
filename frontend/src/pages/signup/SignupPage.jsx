import { useState } from 'react';
import { Link } from 'react-router-dom';
import Button from '../../components/Button/Button.jsx';
import TextField from '../../components/TextField/TextField.jsx';
import TravelBackground from '../../components/TravelBackground/TravelBackground.jsx';
import styles from './SignupPage.module.css';

function SignupPage() {
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    // TODO: appeler le service d'inscription une fois le backend prêt
    console.log(form);
  };

  return (
    <div className={styles.page}>
      <TravelBackground />
      <div className={styles.logo}>
        <img src="/logo.png" alt="Voyago" className={styles.logoIcon} />
        <span className={styles.logoText}>Voyago</span>
      </div>

      <div className={styles.card}>
        <h1 className={styles.title}>Créer un compte</h1>
        <p className={styles.subtitle}>Rejoins Voyago et organise ton prochain voyage entre amis.</p>

        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.row}>
            <TextField
              label="Prénom"
              id="firstName"
              name="firstName"
              value={form.firstName}
              onChange={handleChange}
              placeholder="Sofia"
              required
            />
            <TextField
              label="Nom"
              id="lastName"
              name="lastName"
              value={form.lastName}
              onChange={handleChange}
              placeholder="Martin"
              required
            />
          </div>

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

          <div className={styles.row}>
            <TextField
              label="Mot de passe"
              id="password"
              name="password"
              type="password"
              value={form.password}
              onChange={handleChange}
              placeholder="••••••••"
              required
            />
            <TextField
              label="Confirmer le mot de passe"
              id="confirmPassword"
              name="confirmPassword"
              type="password"
              value={form.confirmPassword}
              onChange={handleChange}
              placeholder="••••••••"
              required
            />
          </div>

          <Button type="submit" fullWidth>
            Créer mon compte
          </Button>
        </form>

        <p className={styles.loginLink}>
          Déjà un compte ? <Link to="/connexion" className={styles.link}>Se connecter</Link>
        </p>
      </div>
    </div>
  );
}

export default SignupPage;
