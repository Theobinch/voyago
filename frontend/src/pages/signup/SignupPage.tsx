import { useState, type ChangeEvent, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import Button from '../../components/Button/Button.tsx';
import TextField from '../../components/TextField/TextField.tsx';
import AuthLayout from '../../components/AuthLayout/AuthLayout.tsx';
import styles from './SignupPage.module.css';

interface SignupForm {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  confirmPassword: string;
}

function SignupPage() {
  const [form, setForm] = useState<SignupForm>({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    // TODO: appeler le service d'inscription une fois le backend prêt
    console.log(form);
  };

  return (
    <AuthLayout title="Créer un compte" subtitle="Rejoins Voyago et organise ton prochain voyage entre amis.">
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
        Déjà un compte ? <Link to="/login" className={styles.link}>Se connecter</Link>
      </p>
    </AuthLayout>
  );
}

export default SignupPage;
