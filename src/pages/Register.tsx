import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthLayout } from "../components/AuthLayout";
import { Alert } from "../components/ui/Alert";
import { Button } from "../components/ui/Button";
import { InputField } from "../components/ui/Field";
import { useAuth } from "../context/AuthContext";

const initialForm = {
  fullName: "",
  email: "",
  phone: "",
  password: "",
};

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const update =
    (field: keyof typeof initialForm) =>
    (e: React.ChangeEvent<HTMLInputElement>) =>
      setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");

    if (form.password.length < 6) {
      setError("La contraseña debe tener al menos 6 caracteres");
      return;
    }

    setLoading(true);
    try {
      await register(form);
      navigate("/profile", { replace: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error al crear la cuenta");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout>
      <h2 className="font-display text-3xl font-extrabold text-neutral-900">
        Crear cuenta
      </h2>
      <p className="mt-1 text-sm text-neutral-500">
        Únete a la comunidad de Hired Experts
      </p>

      <form onSubmit={handleSubmit} className="mt-8 space-y-5">
        {error && <Alert message={error} />}

        <InputField
          label="Nombre completo"
          name="fullName"
          placeholder="Juan Pérez"
          autoComplete="name"
          value={form.fullName}
          onChange={update("fullName")}
          required
        />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <InputField
            label="Email"
            name="email"
            type="email"
            placeholder="tu@email.com"
            autoComplete="email"
            value={form.email}
            onChange={update("email")}
            required
          />
          <InputField
            label="Teléfono"
            name="phone"
            placeholder="+54 9 11..."
            autoComplete="tel"
            value={form.phone}
            onChange={update("phone")}
            required
          />
        </div>

        <InputField
          label="Contraseña"
          name="password"
          type="password"
          placeholder="Mínimo 6 caracteres"
          autoComplete="new-password"
          value={form.password}
          onChange={update("password")}
          required
        />

        <Button type="submit" loading={loading} className="w-full">
          Crear cuenta
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-neutral-500">
        ¿Ya tienes cuenta?{" "}
        <Link to="/login" className="font-semibold text-brand-purple hover:underline">
          Iniciar sesión
        </Link>
      </p>
    </AuthLayout>
  );
}
