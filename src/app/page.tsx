"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";

export default function Home() {
  const [formData, setFormData] = useState({
    nombre: "",
    email: "",
    telefono: "",
    usuarioApp: "",
    motivo: "",
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    try {
      const response = await fetch("/api/solicitudes", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setMessage({
          type: "success",
          text: "¡Solicitud enviada exitosamente! Hemos recibido tu solicitud de eliminación de cuenta. Nuestro equipo la revisará y te contactaremos por correo electrónico en un plazo no mayor a 48 horas hábiles para confirmar el proceso. Gracias por tu paciencia."
        });
        setFormData({
          nombre: "",
          email: "",
          telefono: "",
          usuarioApp: "",
          motivo: "",
        });
      } else {
        setMessage({ type: "error", text: data.error || "Error al enviar la solicitud" });
      }
    } catch (error) {
      setMessage({ type: "error", text: "Error de conexión. Intenta nuevamente." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center p-4">
      <Card className="w-full max-w-2xl shadow-xl">
        <CardHeader className="space-y-2">
          <CardTitle className="text-3xl font-bold text-center">Solicitud de Eliminación de Cuenta</CardTitle>
          <CardDescription className="text-center text-base">
            Aplicación: <span className="font-semibold text-foreground">Venta Sut</span>
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="nombre">Nombre Completo *</Label>
              <Input
                id="nombre"
                type="text"
                placeholder="Tu nombre completo"
                value={formData.nombre}
                onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Correo Electrónico *</Label>
              <Input
                id="email"
                type="email"
                placeholder="tu@email.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="telefono">Teléfono</Label>
              <Input
                id="telefono"
                type="tel"
                placeholder="+52 123 456 7890"
                value={formData.telefono}
                onChange={(e) => setFormData({ ...formData, telefono: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="usuarioApp">Usuario en Venta Sut *</Label>
              <Input
                id="usuarioApp"
                type="text"
                placeholder="Tu usuario en la aplicación"
                value={formData.usuarioApp}
                onChange={(e) => setFormData({ ...formData, usuarioApp: e.target.value })}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="motivo">Motivo de Eliminación *</Label>
              <Textarea
                id="motivo"
                placeholder="Por favor, cuéntanos por qué deseas eliminar tu cuenta"
                value={formData.motivo}
                onChange={(e) => setFormData({ ...formData, motivo: e.target.value })}
                required
                rows={4}
              />
            </div>

            {message && (
              <Alert
                variant={message.type === "error" ? "destructive" : "default"}
                className={message.type === "success" ? "bg-green-50 border-green-200 text-green-800" : ""}
              >
                <AlertDescription className="text-sm leading-relaxed">
                  {message.type === "success" && (
                    <div className="flex items-start gap-3">
                      <svg className="w-5 h-5 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      <span>{message.text}</span>
                    </div>
                  )}
                  {message.type === "error" && message.text}
                </AlertDescription>
              </Alert>
            )}

            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? "Enviando..." : "Enviar Solicitud"}
            </Button>

            <p className="text-sm text-muted-foreground text-center">
              Al enviar esta solicitud, procesaremos la eliminación de tu cuenta de acuerdo con nuestras políticas de privacidad.
            </p>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
