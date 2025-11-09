import express from "express";
import cors from "cors";
import nodemailer from "nodemailer";
import pdf from "pdfkit";
import { Buffer } from "buffer";

const app = express();
const PORT = 3001;

// Middleware
app.use(cors({
  origin: "http://localhost:5173", // o '*' para permitir todos
  methods: ["GET", "POST"],
  credentials: true
}));
app.use(express.json());

// Ruta para enviar compromiso
app.post("/enviar-compromiso", async (req, res) => {
  try {
    const { usuarioEmail, compromisos } = req.body;

    if (!usuarioEmail || !compromisos || compromisos.length === 0) {
      return res.status(400).json({ message: "Datos incompletos" });
    }

    // Crear PDF en memoria
    const doc = new pdf();
    const chunks = [];
    doc.on("data", (chunk) => chunks.push(chunk));
    doc.on("end", async () => {
      const pdfBuffer = Buffer.concat(chunks);

      // Configurar nodemailer usando Outlook / Microsoft
      let transporter = nodemailer.createTransport({
        service: "Outlook365",
        auth: {
          user: usuarioEmail, // Usuario logueado
          pass: req.body.password, // Aquí la contraseña o token de app
        },
      });

      // Enviar correo
      await transporter.sendMail({
        from: usuarioEmail,
        to: usuarioEmail,
        subject: "Compromiso del curso",
        text: "Adjunto tu compromiso firmado",
        attachments: [
          {
            filename: "compromiso.pdf",
            content: pdfBuffer,
          },
        ],
      });

      res.json({ message: "Correo enviado correctamente" });
    });

    // Contenido del PDF
    doc.fontSize(18).text("Compromiso del curso SST", { align: "center" });
    doc.moveDown();
    compromisos.forEach((c, i) => {
      doc.fontSize(14).text(`${i + 1}. ${c}`);
    });
    doc.end();
  } catch (err) {
    console.error("Error enviando el correo:", err);
    res.status(500).json({ message: "Error enviando el correo", error: err.message });
  }
});

app.listen(PORT, () => console.log(`Backend corriendo en puerto ${PORT}`));