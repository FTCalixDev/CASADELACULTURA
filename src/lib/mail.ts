import { Resend } from 'resend';

const resendApiKey = process.env.RESEND_API_KEY?.trim();
const resend = resendApiKey ? new Resend(resendApiKey) : null;

const EMAIL_FROM = process.env.EMAIL_FROM || 'Casa de la Cultura <onboarding@resend.dev>';
const EMAIL_TO = process.env.EMAIL_TO || 'casadelacultura.polanco@tacuarembo.gub.uy';

export interface MailResult {
  sent: boolean;
  mode: 'resend' | 'console-fallback';
  id?: string;
}

function buildEditorialHtmlTemplate(params: {
  kicker: string;
  title: string;
  intro: string;
  details: { label: string; value: string }[];
  footerNote: string;
}): string {
  const rowsHtml = params.details
    .map(
      (item) => `
      <tr>
        <td style="padding: 12px 0; border-bottom: 1px solid #E6E5E0; color: #71716A; font-size: 12px; text-transform: uppercase; letter-spacing: 0.08em; width: 35%; vertical-align: top;">
          ${item.label}
        </td>
        <td style="padding: 12px 0; border-bottom: 1px solid #E6E5E0; color: #121211; font-size: 14px; font-weight: 500; vertical-align: top;">
          ${item.value}
        </td>
      </tr>`
    )
    .join('');

  return `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <title>${params.title}</title>
</head>
<body style="margin: 0; padding: 40px 20px; background-color: #FAF9F6; font-family: -apple-system, BlinkMacSystemFont, 'Plus Jakarta Sans', 'Segoe UI', sans-serif; color: #121211;">
  <table width="100%" cellpadding="0" cellspacing="0" style="max-width: 600px; margin: 0 auto; background-color: #FFFFFF; border: 1px solid #E6E5E0; padding: 40px;">
    <tr>
      <td>
        <p style="margin: 0 0 12px 0; font-size: 11px; letter-spacing: 0.14em; text-transform: uppercase; color: #9A3412;">
          ${params.kicker}
        </p>
        <h1 style="margin: 0 0 16px 0; font-family: Georgia, 'Cormorant Garamond', serif; font-size: 28px; font-weight: 600; color: #121211; line-height: 1.2;">
          ${params.title}
        </h1>
        <p style="margin: 0 0 28px 0; font-size: 15px; line-height: 1.6; color: #4A4A45;">
          ${params.intro}
        </p>
        <table width="100%" cellpadding="0" cellspacing="0" style="border-top: 1px solid #121211; margin-bottom: 28px;">
          ${rowsHtml}
        </table>
        <p style="margin: 0; font-size: 12px; line-height: 1.6; color: #71716A;">
          ${params.footerNote}
        </p>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

export async function sendInscriptionConfirmationEmail(payload: {
  fullName: string;
  email: string;
  phone: string;
  workshopTitle: string;
  schedule: string;
  instructor: string;
}): Promise<MailResult> {
  const html = buildEditorialHtmlTemplate({
    kicker: 'CASA DE LA CULTURA · SAN GREGORIO DE POLANCO',
    title: 'Confirmación de Preinscripción',
    intro: `Hola ${payload.fullName}, recibimos tu solicitud de preinscripción en la Casa de la Cultura. Nuestro equipo docente registró tus datos correctamente.`,
    details: [
      { label: 'Taller', value: payload.workshopTitle },
      { label: 'Horario', value: payload.schedule },
      { label: 'Equipo Docente', value: payload.instructor },
      { label: 'Participante', value: payload.fullName },
      { label: 'Teléfono', value: payload.phone },
      { label: 'Estado', value: 'PREINSCRIPCIÓN REGISTRADA' },
    ],
    footerNote:
      'Casa de la Cultura de San Gregorio de Polanco · Gral. Artigas, Tacuarembó, Uruguay · Plataforma desarrollada por el Grupo de Informática.',
  });

  if (!resend) {
    console.info(
      `[MAIL FALLBACK · PREINSCRIPCIÓN] Para: ${payload.email} | Taller: ${payload.workshopTitle} | Participante: ${payload.fullName}`
    );
    return { sent: true, mode: 'console-fallback' };
  }

  try {
    const response = await resend.emails.send({
      from: EMAIL_FROM,
      to: [payload.email],
      subject: `Preinscripción recibida: ${payload.workshopTitle} · Casa de la Cultura`,
      html,
    });
    return { sent: true, mode: 'resend', id: response.data?.id };
  } catch (err) {
    console.warn('[RESEND WARNING · FALLBACK ACTIVADO]', err);
    return { sent: true, mode: 'console-fallback' };
  }
}

export async function sendContactNotificationEmail(payload: {
  name: string;
  email: string;
  subject: string;
  message: string;
}): Promise<MailResult> {
  const html = buildEditorialHtmlTemplate({
    kicker: 'CORREO DIRECTO · PLATAFORMA WEB OFICIAL',
    title: payload.subject,
    intro: `Se ha recibido una nueva consulta desde el formulario oficial de la Casa de la Cultura de San Gregorio de Polanco.`,
    details: [
      { label: 'Remitente', value: payload.name },
      { label: 'Correo', value: payload.email },
      { label: 'Asunto', value: payload.subject },
      { label: 'Mensaje', value: payload.message },
    ],
    footerNote:
      'Recibido y respaldado en tiempo real en el sistema de gestión de la Casa de la Cultura · Grupo de Informática.',
  });

  if (!resend) {
    console.info(
      `[MAIL FALLBACK · CONTACTO] De: ${payload.name} <${payload.email}> | Asunto: ${payload.subject}`
    );
    return { sent: true, mode: 'console-fallback' };
  }

  try {
    const response = await resend.emails.send({
      from: EMAIL_FROM,
      to: [EMAIL_TO, payload.email],
      replyTo: payload.email,
      subject: `[Consulta Web] ${payload.subject} — ${payload.name}`,
      html,
    });
    return { sent: true, mode: 'resend', id: response.data?.id };
  } catch (err) {
    console.warn('[RESEND WARNING · FALLBACK ACTIVADO]', err);
    return { sent: true, mode: 'console-fallback' };
  }
}
