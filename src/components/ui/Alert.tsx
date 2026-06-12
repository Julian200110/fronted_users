interface AlertProps {
  type?: "error" | "success";
  message: string;
}

export function Alert({ type = "error", message }: AlertProps) {
  const styles =
    type === "error"
      ? "border-red-200 bg-red-50 text-red-700"
      : "border-emerald-200 bg-emerald-50 text-emerald-700";

  return (
    <div className={`rounded-lg border px-3.5 py-2.5 text-sm ${styles}`}>
      {message}
    </div>
  );
}
