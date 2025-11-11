"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";

interface Solicitud {
  filename: string;
  contenido: string;
  fecha: string;
}

export default function AdminPage() {
  const [autenticado, setAutenticado] = useState(false);
  const [password, setPassword] = useState("");
  const [solicitudes, setSolicitudes] = useState<Solicitud[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await fetch("/api/solicitudes", {
        method: "GET",
        headers: {
          "x-admin-password": password,
        },
      });

      if (response.ok) {
        const data = await response.json();
        setSolicitudes(data.solicitudes);
        setAutenticado(true);
        setError("");
      } else {
        setError("Contraseña incorrecta");
        setPassword("");
      }
    } catch (error) {
      setError("Error de conexión");
    } finally {
      setLoading(false);
    }
  };

  const recargarSolicitudes = async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/solicitudes", {
        method: "GET",
        headers: {
          "x-admin-password": password,
        },
      });

      if (response.ok) {
        const data = await response.json();
        setSolicitudes(data.solicitudes);
      }
    } catch (error) {
      setError("Error al recargar solicitudes");
    } finally {
      setLoading(false);
    }
  };

  const handleCerrarSesion = () => {
    setAutenticado(false);
    setPassword("");
    setSolicitudes([]);
  };

  if (!autenticado) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 flex items-center justify-center p-4">
        <Card className="w-full max-w-md shadow-xl">
          <CardHeader>
            <CardTitle className="text-2xl font-bold text-center">Acceso Administrativo</CardTitle>
            <CardDescription className="text-center">
              Ingresa la contraseña para ver las solicitudes
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="password">Contraseña</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="Ingresa la contraseña"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              {error && (
                <Alert variant="destructive">
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              <Button type="submit" className="w-full" disabled={loading}>
                {loading ? "Verificando..." : "Acceder"}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-4">
      <div className="max-w-7xl mx-auto py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold mb-2">Panel de Administración</h1>
            <p className="text-muted-foreground">
              Solicitudes de eliminación de cuenta - Venta Sut
            </p>
          </div>
          <div className="flex gap-3">
            <Button onClick={recargarSolicitudes} variant="outline" disabled={loading}>
              {loading ? "Recargando..." : "Recargar"}
            </Button>
            <Button onClick={handleCerrarSesion} variant="destructive">
              Cerrar Sesión
            </Button>
          </div>
        </div>

        <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <p className="text-sm font-medium">
            Total de solicitudes: <span className="font-bold text-lg">{solicitudes.length}</span>
          </p>
        </div>

        {solicitudes.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <p className="text-muted-foreground text-lg">No hay solicitudes pendientes</p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-6">
            {solicitudes.map((solicitud, index) => (
              <Card key={solicitud.filename} className="shadow-md hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="flex justify-between items-center">
                    <span>Solicitud #{solicitudes.length - index}</span>
                    <span className="text-sm font-normal text-muted-foreground">
                      {new Date(solicitud.fecha).toLocaleString("es-ES")}
                    </span>
                  </CardTitle>
                  <CardDescription>{solicitud.filename}</CardDescription>
                </CardHeader>
                <CardContent>
                  <pre className="bg-slate-100 p-4 rounded-lg overflow-x-auto text-sm whitespace-pre-wrap font-mono">
                    {solicitud.contenido}
                  </pre>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
