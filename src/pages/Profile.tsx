import { useEffect, useState, type FormEvent } from "react";
import { Navbar } from "../components/Navbar";
import { Alert } from "../components/ui/Alert";
import { Button } from "../components/ui/Button";
import { InputField } from "../components/ui/Field";
import { useAuth } from "../context/AuthContext";
import type { ProfileUpdate } from "../types";
import axios from "axios";
import { api } from "../services/api";

function buildForm(user: {
  fullName: string;
  email: string;
  phone: string;
}) {
  return {
    fullName: user.fullName,
    email: user.email,
    phone: user.phone,
  };
}

export default function Profile() {
  const { user, updateProfile } = useAuth();
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState(() => (user ? buildForm(user) : null));
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [saving, setSaving] = useState(false);
  useEffect(() => {
    if (user && !editing) setForm(buildForm(user));
  }, [user, editing]);

  if (!user || !form) return null;

  const initial = (user.fullName || user.email || "?").charAt(0).toUpperCase();

  const update =
    (field: keyof NonNullable<typeof form>) =>
    (
      e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) =>
      setForm((prev) => (prev ? { ...prev, [field]: e.target.value } : prev));

  const startEdit = () => {
    setError("");
    setSuccess("");
    setEditing(true);
  };

  const cancelEdit = () => {
    setForm(buildForm(user));
    setEditing(false);
    setError("");
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setSaving(true);
    try {
      const changes: ProfileUpdate = {
        fullName: form.fullName,
        email: form.email,
        phone: form.phone,
      };
      await updateProfile(changes);
      setEditing(false);
      setSuccess("Perfil actualizado correctamente");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error al guardar");
    } finally {
      setSaving(false);
    }
  };

  const logs = JSON.parse(localStorage.getItem("logs") as string);

  return (
    <div className="min-h-screen bg-neutral-50">
      <Navbar />

      <div className="h-40 bg-gradient-to-r from-brand-blue to-brand-blue-dark lg:h-48" />

      <main className="mx-auto -mt-20 max-w-4xl px-4 pb-16 lg:-mt-24">
        <form
          onSubmit={handleSubmit}
          className="rounded-2xl bg-white p-6 shadow-xl lg:p-8"
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex items-center gap-4">
              <div className="flex h-24 w-24 -mt-16 items-center justify-center rounded-full bg-brand-purple text-4xl font-extrabold text-white shadow-lg ring-4 ring-white">
                {initial}
              </div>
              <div>
                <h1 className="font-display text-2xl font-extrabold text-neutral-900">
                  {user.fullName || user.email}
                </h1>
                <p className="text-sm text-neutral-500">@{user.email}</p>
              </div>
            </div>

            {!editing ? (
              <Button type="button" onClick={startEdit} className="shrink-0">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4 w-4"
                >
                  <path d="M12 20h9" />
                  <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4Z" />
                </svg>
                Editar
              </Button>
            ) : (
              <div className="flex shrink-0 gap-2">
                <Button type="button" variant="secondary" onClick={cancelEdit}>
                  Cancelar
                </Button>
                <Button type="submit" loading={saving}>
                  Guardar
                </Button>
              </div>
            )}
          </div>

          {(error || success) && (
            <div className="mt-6">
              {error && <Alert message={error} />}
              {success && <Alert type="success" message={success} />}
            </div>
          )}

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
            <InputField
              label="Nombre completo"
              name="fullName"
              value={form.fullName}
              onChange={update("fullName")}
              disabled={!editing}
            />
            <InputField
              label="Email"
              name="email"
              type="email"
              value={form.email}
              disabled
            />
            <InputField
              label="Teléfono"
              name="phone"
              value={form.phone}
              onChange={update("phone")}
              disabled={!editing}
            />
          </div>

          <h2 className="font-display text-xl font-extrabold text-neutral-900 mt-8">
            Logs
          </h2>
          <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-4">
              {logs.body.map((log: {id: number, log: string}) => (
                <div key={log.id} className="mt-5 bg-gradient-to-r from-brand-blue to-brand-blue-dark p-2 rounded-lg text-sm text-neutral-900 flex flex-col justify-center items-center">
                  <span className="font-bold mr-2 text-[30px] text-white">#{log.id}</span>
                  <span className="text-white">{log.log}</span>
                </div>
              ))}

          </div>
        </form>
      </main>
    </div>
  );
}
