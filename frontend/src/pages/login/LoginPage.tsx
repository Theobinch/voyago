import { useState, type ChangeEvent, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import Button from '../../components/Button/Button.tsx';
import TextField from '../../components/TextField/TextField.tsx';
import AuthLayout from '../../components/AuthLayout/AuthLayout.tsx';
import styles from './LoginPage.module.css';

interface LoginForm {
  email: string;
  password: string;
}

function LoginPage() {
  const [form, setForm] = useState<LoginForm>({
    email: '',
    password: '',
  });

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    // TODO: appeler le service de connexion une fois le backend prêt
    console.log(form);
  };

  return (
    <AuthLayout title="Se connecter" subtitle="Content de te revoir sur Voyago.">
      <form className={styles.form} onSubmit={handleSubmit}>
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

        <Link to="/forgot-password" className={styles.forgotLink}>
          Mot de passe oublié ?
        </Link>

        <Button type="submit" fullWidth>
          Se connecter
        </Button>
      </form>

      <p className={styles.signupLink}>
        Pas encore de compte ? <Link to="/signup" className={styles.link}>Créer un compte</Link>
      </p>
    </AuthLayout>
  );
}

export default LoginPage;
