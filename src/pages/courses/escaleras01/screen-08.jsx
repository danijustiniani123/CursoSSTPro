import React, { useState } from "react";
import { PublicClientApplication } from "@azure/msal-browser";
import { msalConfig, loginRequest } from "../../../config/authConfig";
import { Client } from "@microsoft/microsoft-graph-client";
import { PDFDocument, rgb, StandardFonts } from 'pdf-lib';

export default function Screen08({ user, onBack, usuarioEmail }) {
  const [compromiso, setCompromiso] = useState(false);
  const [sending, setSending] = useState(false);
  const [message, setMessage] = useState("");

  const msalInstance = new PublicClientApplication(msalConfig);

  // Función para generar PDF real
  const generarPDF = async (usuarioNombre, cursoNombre, userEmail) => {
    try {
      const pdfDoc = await PDFDocument.create();
      const page = pdfDoc.addPage([600, 800]);
      const { width, height } = page.getSize();
      
      const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
      const boldFont = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
      
      // Título
      page.drawText('COMPROMISO DE SEGURIDAD Y SALUD EN EL TRABAJO', {
        x: 50,
        y: height - 80,
        size: 16,
        font: boldFont,
        color: rgb(0.12, 0.25, 0.69)
      });
      
      // Línea decorativa
      page.drawLine({
        start: { x: 50, y: height - 95 },
        end: { x: width - 50, y: height - 95 },
        thickness: 2,
        color: rgb(0.12, 0.25, 0.69)
      });
      
      // Información del curso
      page.drawText('INFORMACIÓN DEL CURSO', {
        x: 50,
        y: height - 130,
        size: 14,
        font: boldFont,
        color: rgb(0.2, 0.2, 0.2)
      });
      
      page.drawText(`Curso: ${cursoNombre}`, {
        x: 70,
        y: height - 160,
        size: 12,
        font: font
      });
      
      page.drawText(`Participante: ${usuarioNombre}`, {
        x: 70,
        y: height - 180,
        size: 12,
        font: font
      });
      
      page.drawText(`Email: ${userEmail}`, {
        x: 70,
        y: height - 200,
        size: 12,
        font: font
      });
      
      page.drawText(`Fecha: ${new Date().toLocaleDateString('es-ES')}`, {
        x: 70,
        y: height - 220,
        size: 12,
        font: font
      });
      
      // Declaración de compromiso
      page.drawText('DECLARACIÓN DE COMPROMISO', {
        x: 50,
        y: height - 270,
        size: 14,
        font: boldFont,
        color: rgb(0.2, 0.2, 0.2)
      });
      
      page.drawText(`Yo, ${usuarioNombre}, mediante la presente me comprometo a:`, {
        x: 70,
        y: height - 300,
        size: 12,
        font: font
      });
      
      // Lista de compromisos
      const compromisos = [
        "Cumplir con las normas de seguridad establecidas en el trabajo",
        "Utilizar correctamente los equipos de protección personal proporcionados",
        "Reportar inmediatamente cualquier condición insegura o acto inseguro",
        "Participar activamente en las capacitaciones y programas de SST",
        "Velar por mi seguridad y la de mis compañeros de trabajo",
        "Seguir los procedimientos establecidos para trabajos en altura",
        "Mantener mi área de trabajo limpia y ordenada",
        "Utilizar las escaleras fijas de manera segura y según lo capacitado"
      ];
      
      let yPosition = height - 330;
      compromisos.forEach((compromiso, index) => {
        if (yPosition < 100) {
          // Si nos quedamos sin espacio, crear nueva página
          const newPage = pdfDoc.addPage([600, 800]);
          yPosition = 750;
        }
        
        const currentPage = pdfDoc.getPageCount() === 1 ? page : pdfDoc.getPage(pdfDoc.getPageCount() - 1);
        
        currentPage.drawText(`${index + 1}.`, {
          x: 70,
          y: yPosition,
          size: 11,
          font: boldFont,
          color: rgb(0.12, 0.25, 0.69)
        });
        
        currentPage.drawText(compromiso, {
          x: 90,
          y: yPosition,
          size: 11,
          font: font,
          maxWidth: width - 110
        });
        
        yPosition -= 25;
      });
      
      // Firma en la última página
      const lastPage = pdfDoc.getPage(pdfDoc.getPageCount() - 1);
      lastPage.drawText('_________________________', {
        x: 200,
        y: 150,
        size: 12,
        font: font
      });
      
      lastPage.drawText('Firma del Participante', {
        x: 220,
        y: 130,
        size: 10,
        font: font
      });
      
      lastPage.drawText(usuarioNombre, {
        x: 240,
        y: 110,
        size: 10,
        font: boldFont
      });
      
      // Pie de página
      lastPage.drawText('Documento generado automáticamente - Sistema de Capacitación SST', {
        x: 150,
        y: 50,
        size: 8,
        font: font,
        color: rgb(0.5, 0.5, 0.5)
      });
      
      const pdfBytes = await pdfDoc.save();
      const pdfBase64 = btoa(String.fromCharCode(...new Uint8Array(pdfBytes)));
      return pdfBase64;
      
    } catch (error) {
      console.error("Error generando PDF:", error);
      throw new Error("No se pudo generar el documento PDF");
    }
  };

  const handleEnviar = async () => {
    if (!compromiso) {
      alert("Debes aceptar el compromiso antes de continuar");
      return;
    }

    setSending(true);
    setMessage("");

    try {
      // Obtener la cuenta del usuario logueado
      const account = msalInstance.getAllAccounts()[0];
      if (!account) {
        throw new Error("No hay usuario logueado. Por favor, inicia sesión nuevamente.");
      }

      console.log("🔑 Usuario logueado:", account.username);

      // Obtener token silenciosamente
      const response = await msalInstance.acquireTokenSilent({
        ...loginRequest,
        account: account
      });

      // Crear cliente Graph
      const client = Client.init({
        authProvider: (done) => {
          done(null, response.accessToken);
        }
      });

      // Obtener información del usuario actual
      const userInfo = await client.api("/me").get();
      const userEmail = userInfo.mail || userInfo.userPrincipalName;
      const userName = userInfo.displayName || userInfo.givenName || "Usuario";

      console.log("📧 Enviando correo desde/hacia:", userEmail);

      // Generar PDF
      const pdfContent = await generarPDF(userName, "Escaleras Fijas", userEmail);

      // Crear el email
      const email = {
        message: {
          subject: "📋 Mi Compromiso de SST - Curso Escaleras Fijas",
          body: {
            contentType: "HTML",
            content: `
              <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #ffffff;">
                <div style="background: linear-gradient(135deg, #1e40af, #3b82f6); padding: 30px; text-align: center; color: white;">
                  <h1 style="margin: 0; font-size: 24px; font-weight: 600;">🎓 Compromiso de Seguridad</h1>
                  <p style="margin: 10px 0 0 0; font-size: 16px; opacity: 0.9;">Curso: Escaleras Fijas</p>
                </div>
                
                <div style="padding: 30px;">
                  <p style="font-size: 16px; color: #374151; line-height: 1.6;">
                    Hola <strong style="color: #1e40af;">${userName}</strong>,
                  </p>
                  
                  <p style="font-size: 16px; color: #374151; line-height: 1.6;">
                    Adjuntamos tu <strong>Compromiso de Seguridad y Salud en el Trabajo</strong> 
                    que has firmado digitalmente al completar exitosamente el curso <strong>Escaleras Fijas</strong>.
                  </p>
                  
                  <div style="background: #f0f9ff; border-left: 4px solid #1e40af; padding: 20px; margin: 25px 0; border-radius: 0 8px 8px 0;">
                    <h3 style="color: #1e40af; margin: 0 0 15px 0; font-size: 18px;">📝 Tu Compromiso Incluye:</h3>
                    <ul style="color: #374151; line-height: 1.6; margin: 0; padding-left: 20px;">
                      <li>Cumplir con las normas de seguridad establecidas</li>
                      <li>Utilizar correctamente los equipos de protección</li>
                      <li>Reportar condiciones inseguras inmediatamente</li>
                      <li>Participar activamente en capacitaciones de SST</li>
                      <li>Velar por tu seguridad y la de tus compañeros</li>
                    </ul>
                  </div>
                  
                  <p style="font-size: 16px; color: #374151; line-height: 1.6;">
                    <strong>🔒 Guarda este documento</strong> como evidencia de tu compromiso con la seguridad laboral 
                    y como parte de tu registro de capacitaciones.
                  </p>
                  
                  <div style="background: #f8fafc; border: 1px solid #e2e8f0; padding: 20px; border-radius: 8px; margin: 25px 0;">
                    <p style="margin: 0; color: #64748b; font-size: 14px; text-align: center;">
                      <strong>📎 Archivo adjunto:</strong> compromiso-sst-escaleras-fijas-${userName.replace(/\s+/g, '-').toLowerCase()}.pdf
                    </p>
                  </div>
                  
                  <p style="font-size: 16px; color: #374151; line-height: 1.6;">
                    Saludos cordiales,<br>
                    <strong style="color: #1e40af;">Equipo de Seguridad y Salud en el Trabajo</strong>
                  </p>
                </div>
                
                <div style="background: #f8fafc; padding: 20px; text-align: center; border-top: 1px solid #e2e8f0;">
                  <p style="margin: 0; color: #64748b; font-size: 12px;">
                    Este correo fue generado automáticamente por el Sistema de Capacitación SST.<br>
                    Por favor no respondas a este mensaje.
                  </p>
                </div>
              </div>
            `
          },
          toRecipients: [
            {
              emailAddress: {
                address: userEmail // Se envía al mismo usuario
              }
            }
          ],
          attachments: [
            {
              "@odata.type": "#microsoft.graph.fileAttachment",
              name: `compromiso-sst-escaleras-fijas-${userName.replace(/\s+/g, '-').toLowerCase()}.pdf`,
              contentBytes: pdfContent,
              contentType: "application/pdf"
            }
          ]
        },
        saveToSentItems: "true"
      };

      // Enviar el correo
      await client.api("/me/sendMail").post(email);

      setMessage(`✅ ¡Compromiso enviado correctamente! Revisa tu bandeja de entrada: ${userEmail}`);
      setCompromiso(false);

    } catch (err) {
      console.error("❌ Error enviando compromiso:", err);
      
      if (err.name === "InteractionRequiredAuthError") {
        setMessage("❌ Necesitas reautenticarte. Por favor, cierra sesión y vuelve a entrar.");
      } else if (err.message?.includes("Mail.Send")) {
        setMessage("❌ No tienes permisos para enviar correos. Contacta al administrador.");
      } else {
        setMessage("❌ Error enviando el compromiso: " + (err.message || "Error desconocido"));
      }
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="w-full min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-50 to-slate-100 px-4 py-8">
      <div className="bg-white p-8 rounded-2xl shadow-xl max-w-md w-full border border-blue-100">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl">📋</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Compromiso SST</h1>
          <p className="text-gray-600">Curso: Escaleras Fijas</p>
        </div>

        {/* Checkbox de compromiso */}
        <div className="mb-8">
          <p className="text-gray-700 mb-4 text-center">
            Marca la casilla para confirmar tu compromiso con la seguridad:
          </p>
          
          <label className={`flex items-start gap-4 p-6 border-2 rounded-xl cursor-pointer transition-all duration-200 ${
            compromiso 
              ? "border-green-500 bg-green-50 shadow-md" 
              : "border-gray-300 bg-white hover:border-blue-400 hover:bg-blue-50"
          }`}>
            <input
              type="checkbox"
              checked={compromiso}
              onChange={(e) => setCompromiso(e.target.checked)}
              className="mt-1 w-5 h-5 text-blue-600 rounded focus:ring-blue-500 focus:ring-2"
            />
            <div className="flex-1">
              <span className={`font-semibold text-lg ${
                compromiso ? "text-green-700" : "text-gray-900"
              }`}>
                ✅ Acepto el Compromiso de Seguridad
              </span>
              <ul className="text-sm text-gray-600 mt-3 space-y-2">
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                  Cumplir normas de seguridad establecidas
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                  Utilizar equipos de protección personal
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                  Reportar condiciones inseguras
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                  Participar en capacitaciones SST
                </li>
              </ul>
            </div>
          </label>
        </div>

        {/* Botón de enviar */}
        <button
          onClick={handleEnviar}
          disabled={sending || !compromiso}
          className={`w-full px-8 py-4 text-white rounded-xl font-semibold text-lg mb-6 transition-all duration-200 ${
            sending || !compromiso 
              ? "bg-gray-400 cursor-not-allowed transform scale-95" 
              : "bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 shadow-lg hover:shadow-xl transform hover:scale-105"
          }`}
        >
          {sending ? (
            <div className="flex items-center justify-center">
              <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white mr-3"></div>
              Enviando a Mi Correo...
            </div>
          ) : (
            "📧 Enviar Compromiso a Mi Correo"
          )}
        </button>

        {/* Mensaje de estado */}
        {message && (
          <div className={`p-4 rounded-lg text-center mb-6 border-2 ${
            message.includes("✅") 
              ? "bg-green-50 text-green-800 border-green-200 shadow-sm" 
              : "bg-red-50 text-red-800 border-red-200 shadow-sm"
          }`}>
            <div className="font-semibold">
              {message.includes("✅") ? "✅ Éxito" : "❌ Error"}
            </div>
            <div className="text-sm mt-1">{message.replace(/✅|❌/g, '')}</div>
          </div>
        )}

        {/* Botón volver */}
        <button
          onClick={onBack}
          disabled={sending}
          className="w-full px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-all duration-200 disabled:bg-gray-400 disabled:cursor-not-allowed font-medium"
        >
          ← Volver al Menú Principal
        </button>

        {/* Información adicional */}
        <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
          <p className="text-xs text-blue-700 text-center">
            <strong>📨 Nota:</strong> El compromiso se enviará a tu correo electrónico corporativo 
            desde donde iniciaste sesión. Revisa tu bandeja de entrada y spam.
          </p>
        </div>
      </div>
    </div>
  );
}