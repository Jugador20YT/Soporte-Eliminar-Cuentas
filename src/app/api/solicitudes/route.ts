import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const SOLICITUDES_DIR = path.join(process.cwd(), "solicitudes");
const ADMIN_PASSWORD = "admin2024"; // Cambia esta contraseña

// Asegurar que existe el directorio
if (!fs.existsSync(SOLICITUDES_DIR)) {
  fs.mkdirSync(SOLICITUDES_DIR, { recursive: true });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { nombre, email, telefono, usuarioApp, motivo } = body;

    // Validaciones
    if (!nombre || !email || !usuarioApp || !motivo) {
      return NextResponse.json(
        { error: "Faltan campos obligatorios" },
        { status: 400 }
      );
    }

    // Crear nombre de archivo único con timestamp
    const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
    const filename = `solicitud_${timestamp}.txt`;
    const filepath = path.join(SOLICITUDES_DIR, filename);

    // Contenido del archivo
    const contenido = `
========================================
SOLICITUD DE ELIMINACIÓN DE CUENTA
========================================
Aplicación: Venta Sut
Fecha: ${new Date().toLocaleString("es-ES")}

DATOS DEL USUARIO:
------------------
Nombre: ${nombre}
Email: ${email}
Teléfono: ${telefono || "No proporcionado"}
Usuario en App: ${usuarioApp}

MOTIVO:
-------
${motivo}

========================================
`;

    // Guardar archivo
    fs.writeFileSync(filepath, contenido.trim());

    return NextResponse.json(
      { message: "Solicitud guardada correctamente", filename },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error al guardar solicitud:", error);
    return NextResponse.json(
      { error: "Error al procesar la solicitud" },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    // Verificar contraseña en headers
    const password = request.headers.get("x-admin-password");

    if (password !== ADMIN_PASSWORD) {
      return NextResponse.json(
        { error: "Acceso no autorizado" },
        { status: 401 }
      );
    }

    // Leer todos los archivos de solicitudes
    const files = fs.readdirSync(SOLICITUDES_DIR);
    const txtFiles = files.filter(file => file.endsWith(".txt"));

    const solicitudes = txtFiles.map(file => {
      const filepath = path.join(SOLICITUDES_DIR, file);
      const contenido = fs.readFileSync(filepath, "utf-8");
      const stats = fs.statSync(filepath);

      return {
        filename: file,
        contenido,
        fecha: stats.mtime,
      };
    });

    // Ordenar por fecha más reciente
    solicitudes.sort((a, b) => b.fecha.getTime() - a.fecha.getTime());

    return NextResponse.json({ solicitudes }, { status: 200 });
  } catch (error) {
    console.error("Error al leer solicitudes:", error);
    return NextResponse.json(
      { error: "Error al obtener solicitudes" },
      { status: 500 }
    );
  }
}
