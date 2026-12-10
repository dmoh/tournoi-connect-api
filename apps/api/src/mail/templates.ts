import type { MailMessage } from './mail-sender.js';

const escape = (value: string) =>
  value.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

/**
 * Code de connexion. Le code est dans l'objet : il se lit dans la
 * notification sans ouvrir l'email, et les téléphones le proposent au clavier.
 */
export function loginCodeMail(to: string, code: string): MailMessage {
  const subject = `${code} est votre code Tournoi Connect`;
  const text = [
    `Votre code de connexion : ${code}`,
    '',
    'Il est valable 10 minutes. Si vous n’avez rien demandé, ignorez cet email : personne ne peut se connecter sans ce code.',
    '',
    'Tournoi Connect',
  ].join('\n');
  const html = `<!doctype html><html lang="fr"><body style="margin:0;padding:24px;background:#f4f7fa;font-family:Inter,Arial,sans-serif;color:#0a1a2b">
<div style="max-width:420px;margin:0 auto;background:#ffffff;border-radius:16px;padding:24px">
<p style="margin:0 0 8px;font-size:15px">Votre code de connexion</p>
<p style="margin:0 0 16px;font-size:36px;font-weight:700;letter-spacing:6px;color:#062541">${escape(code)}</p>
<p style="margin:0;font-size:14px;color:#4a5a6c">Il est valable 10 minutes. Si vous n’avez rien demandé, ignorez cet email : personne ne peut se connecter sans ce code.</p>
</div></body></html>`;
  return { to, subject, text, html };
}

const ROLE_LABEL = {
  OWNER: 'propriétaire',
  ADMIN: 'admin',
  STAFF: 'bénévole',
} as const;

/** Invitation à rejoindre un club : un bouton, valable 7 jours. */
export function invitationMail(
  to: string,
  invite: {
    club: string;
    invitedBy: string | null;
    role: keyof typeof ROLE_LABEL;
    url: string;
  },
): MailMessage {
  const who = invite.invitedBy ?? 'Un membre du club';
  const subject = `${who} vous invite à rejoindre ${invite.club} sur Tournoi Connect`;
  const role = ROLE_LABEL[invite.role];
  const text = [
    `${who} vous invite à rejoindre ${invite.club} en tant que ${role}.`,
    '',
    `Accepter l’invitation : ${invite.url}`,
    '',
    'Le lien est valable 7 jours et réservé à cette adresse. Si vous ne connaissez pas ce club, ignorez cet email.',
    '',
    'Tournoi Connect',
  ].join('\n');
  const html = `<!doctype html><html lang="fr"><body style="margin:0;padding:24px;background:#f4f7fa;font-family:Inter,Arial,sans-serif;color:#0a1a2b">
<div style="max-width:420px;margin:0 auto;background:#ffffff;border-radius:16px;padding:24px">
<p style="margin:0 0 8px;font-size:15px">${escape(who)} vous invite à rejoindre</p>
<p style="margin:0 0 4px;font-size:24px;font-weight:700;color:#062541">${escape(invite.club)}</p>
<p style="margin:0 0 20px;font-size:14px;color:#4a5a6c">en tant que ${escape(role)}</p>
<a href="${escape(invite.url)}" style="display:inline-block;background:#062541;color:#ffffff;text-decoration:none;font-weight:600;padding:14px 20px;border-radius:12px">Accepter l’invitation</a>
<p style="margin:20px 0 0;font-size:13px;color:#4a5a6c">Le lien est valable 7 jours et réservé à cette adresse. Si vous ne connaissez pas ce club, ignorez cet email.</p>
</div></body></html>`;
  return { to, subject, text, html };
}

/** Inscription confirmée (tournoi gratuit, ou paiement reçu). */
export function registrationConfirmedMail(
  to: string,
  info: { team: string; tournament: string; date: string; url: string },
): MailMessage {
  const subject = `${info.team} est inscrite au ${info.tournament}`;
  const text = [
    `L’inscription de ${info.team} au ${info.tournament} (${info.date}) est confirmée.`,
    '',
    `Suivre le tournoi : ${info.url}`,
    '',
    'Tournoi Connect',
  ].join('\n');
  const html = `<!doctype html><html lang="fr"><body style="margin:0;padding:24px;background:#f4f7fa;font-family:Inter,Arial,sans-serif;color:#0a1a2b">
<div style="max-width:420px;margin:0 auto;background:#ffffff;border-radius:16px;padding:24px">
<p style="margin:0 0 8px;font-size:15px">Inscription confirmée</p>
<p style="margin:0 0 4px;font-size:22px;font-weight:700;color:#062541">${escape(info.team)}</p>
<p style="margin:0 0 20px;font-size:14px;color:#4a5a6c">${escape(info.tournament)} · ${escape(info.date)}</p>
<a href="${escape(info.url)}" style="display:inline-block;background:#062541;color:#ffffff;text-decoration:none;font-weight:600;padding:14px 20px;border-radius:12px">Suivre le tournoi</a>
</div></body></html>`;
  return { to, subject, text, html };
}

/**
 * Place libérée pour une équipe en liste d'attente d'un tournoi payant : elle
 * est tenue jusqu'à la date limite, le paiement se fait depuis Mes équipes.
 */
export function waitlistOfferMail(
  to: string,
  info: {
    team: string;
    tournament: string;
    date: string;
    amount: string;
    dueDate: string;
    url: string;
  },
): MailMessage {
  const subject = `Une place s’est libérée pour ${info.team} au ${info.tournament}`;
  const hold = `La place de ${info.team} au ${info.tournament} (${info.date}) est tenue jusqu’au ${info.dueDate}. Passé ce délai, elle est proposée à l’équipe suivante.`;
  const text = [
    hold,
    '',
    `Payer la place (${info.amount}) : ${info.url}`,
    '',
    'Rien n’est prélevé avant votre paiement. Si vous ne souhaitez plus participer, renoncez à la place depuis la même page.',
    '',
    'Tournoi Connect',
  ].join('\n');
  const html = `<!doctype html><html lang="fr"><body style="margin:0;padding:24px;background:#f4f7fa;font-family:Inter,Arial,sans-serif;color:#0a1a2b">
<div style="max-width:420px;margin:0 auto;background:#ffffff;border-radius:16px;padding:24px">
<p style="margin:0 0 8px;font-size:15px">Une place s’est libérée</p>
<p style="margin:0 0 4px;font-size:22px;font-weight:700;color:#062541">${escape(info.team)}</p>
<p style="margin:0 0 16px;font-size:14px;color:#4a5a6c">${escape(info.tournament)} · ${escape(info.date)}</p>
<p style="margin:0 0 20px;font-size:15px">${escape(hold)}</p>
<a href="${escape(info.url)}" style="display:inline-block;background:#062541;color:#ffffff;text-decoration:none;font-weight:600;padding:14px 20px;border-radius:12px">Payer la place (${escape(info.amount)})</a>
<p style="margin:20px 0 0;font-size:13px;color:#4a5a6c">Rien n’est prélevé avant votre paiement. Si vous ne souhaitez plus participer, renoncez à la place depuis la même page.</p>
</div></body></html>`;
  return { to, subject, text, html };
}

/**
 * Paiement reçu mais non retenu, intégralement remboursé : tournoi complet
 * entre-temps, ou second paiement d'une inscription déjà réglée.
 */
export function registrationRefundedMail(
  to: string,
  info: {
    team: string;
    tournament: string;
    amount: string;
    reason: 'full' | 'duplicate';
  },
): MailMessage {
  const subject =
    info.reason === 'full'
      ? `${info.tournament} est complet : votre paiement est remboursé`
      : `Paiement en double pour ${info.team} : il est remboursé`;
  const why =
    info.reason === 'full'
      ? `Le ${info.tournament} est devenu complet avant la confirmation de votre paiement : l’inscription de ${info.team} n’a pas pu être retenue.`
      : `L’inscription de ${info.team} au ${info.tournament} était déjà réglée : ce second paiement n’est pas retenu.`;
  const refund = `Votre paiement de ${info.amount} vous est intégralement remboursé. Il apparaît sur votre compte sous 5 à 10 jours selon votre banque.`;
  const text = [why, '', refund, '', 'Tournoi Connect'].join('\n');
  const html = `<!doctype html><html lang="fr"><body style="margin:0;padding:24px;background:#f4f7fa;font-family:Inter,Arial,sans-serif;color:#0a1a2b">
<div style="max-width:420px;margin:0 auto;background:#ffffff;border-radius:16px;padding:24px">
<p style="margin:0 0 8px;font-size:15px">Paiement remboursé</p>
<p style="margin:0 0 4px;font-size:22px;font-weight:700;color:#062541">${escape(info.team)}</p>
<p style="margin:0 0 16px;font-size:14px;color:#4a5a6c">${escape(info.tournament)}</p>
<p style="margin:0 0 12px;font-size:15px">${escape(why)}</p>
<p style="margin:0;font-size:14px;color:#4a5a6c">${escape(refund)}</p>
</div></body></html>`;
  return { to, subject, text, html };
}

/** Confirmation de la suppression du compte (RGPD, droit à l'effacement). */
export function accountDeletedMail(to: string): MailMessage {
  const subject = 'Votre compte Tournoi Connect est supprimé';
  const body =
    'Votre compte et vos données personnelles ont été supprimés. Les inscriptions d’équipe confirmées restent aux tournois concernés, sans votre nom ni votre téléphone.';
  const text = [
    body,
    '',
    'Si vous n’êtes pas à l’origine de cette suppression, répondez à cet email.',
    '',
    'Tournoi Connect',
  ].join('\n');
  const html = `<!doctype html><html lang="fr"><body style="margin:0;padding:24px;background:#f4f7fa;font-family:Inter,Arial,sans-serif;color:#0a1a2b">
<div style="max-width:420px;margin:0 auto;background:#ffffff;border-radius:16px;padding:24px">
<p style="margin:0 0 12px;font-size:20px;font-weight:700;color:#062541">Compte supprimé</p>
<p style="margin:0 0 12px;font-size:15px">${escape(body)}</p>
<p style="margin:0;font-size:14px;color:#4a5a6c">Si vous n’êtes pas à l’origine de cette suppression, répondez à cet email.</p>
</div></body></html>`;
  return { to, subject, text, html };
}

export const REASON_LABEL = {
  ILLEGAL: 'contenu illicite',
  ABUSE: 'propos injurieux ou harcèlement',
  PRIVACY: 'atteinte à la vie privée',
  SPAM: 'publicité abusive ou arnaque',
  OTHER: 'autre motif',
} as const;

/** Nouveau signalement, pour les admins de la plateforme. */
export function reportReceivedMail(
  to: string,
  report: {
    tournament: string;
    reason: keyof typeof REASON_LABEL;
    url: string;
  },
): MailMessage {
  const reason = REASON_LABEL[report.reason];
  const subject = `Signalement : ${report.tournament} (${reason})`;
  const text = [
    `Un contenu du tournoi « ${report.tournament} » a été signalé : ${reason}.`,
    '',
    `Traiter le signalement : ${report.url}`,
    '',
    'Tournoi Connect',
  ].join('\n');
  const html = `<!doctype html><html lang="fr"><body style="margin:0;padding:24px;background:#f4f7fa;font-family:Inter,Arial,sans-serif;color:#0a1a2b">
<div style="max-width:420px;margin:0 auto;background:#ffffff;border-radius:16px;padding:24px">
<p style="margin:0 0 8px;font-size:15px">Nouveau signalement : ${escape(reason)}</p>
<p style="margin:0 0 20px;font-size:20px;font-weight:700;color:#062541">${escape(report.tournament)}</p>
<a href="${escape(report.url)}" style="display:inline-block;background:#062541;color:#ffffff;text-decoration:none;font-weight:600;padding:12px 20px;border-radius:12px">Traiter le signalement</a>
</div></body></html>`;
  return { to, subject, text, html };
}

/** Contenu masqué par la modération, pour les propriétaires du club. */
export function contentHiddenMail(
  to: string,
  hidden: { club: string; tournament: string; what: string },
): MailMessage {
  const subject = `Contenu masqué par la modération : ${hidden.club}`;
  const body = `Suite à un signalement, ${hidden.what} (${hidden.tournament}) a été masqué par la modération de Tournoi Connect.`;
  const text = [
    body,
    '',
    'Si vous pensez qu’il s’agit d’une erreur, répondez à cet email en expliquant le contexte : nous réexaminerons la décision.',
    '',
    'Tournoi Connect',
  ].join('\n');
  const html = `<!doctype html><html lang="fr"><body style="margin:0;padding:24px;background:#f4f7fa;font-family:Inter,Arial,sans-serif;color:#0a1a2b">
<div style="max-width:420px;margin:0 auto;background:#ffffff;border-radius:16px;padding:24px">
<p style="margin:0 0 12px;font-size:15px">${escape(body)}</p>
<p style="margin:0;font-size:14px;color:#4a5a6c">Si vous pensez qu’il s’agit d’une erreur, répondez à cet email en expliquant le contexte : nous réexaminerons la décision.</p>
</div></body></html>`;
  return { to, subject, text, html };
}

/** Montant en euros (« 963,00 € »), comme sur la page de paiement. */
export const eurosLabel = (cents: number) =>
  new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(
    cents / 100,
  );

const TIER_NAME = {
  GOLD: 'Or',
  SILVER: 'Argent',
  BRONZE: 'Bronze',
  FIELD: 'Terrain',
} as const;

/** Nom du pack comme dans l'app : « Pack Or », « Sponsor de terrain ». */
export function packLabel(tier: keyof typeof TIER_NAME): string {
  return tier === 'FIELD' ? 'Sponsor de terrain' : `Pack ${TIER_NAME[tier]}`;
}

function sponsorCard(
  title: string,
  lines: readonly string[],
  button?: { label: string; url: string },
): string {
  // Carte de 420 px fixée pour Outlook (moteur Word) par une table fantôme ;
  // bouton en cellule colorée, cliquable en entier ; thème clair imposé.
  const rows = lines
    .map(
      (l, i) =>
        `<p style="margin:0 0 ${i === lines.length - 1 ? 20 : 6}px;font-size:${i === 0 ? 20 : 14}px;${i === 0 ? 'font-weight:700;color:#062541' : 'color:#4a5a6c'}">${escape(l)}</p>`,
    )
    .join('\n');
  const cta = button
    ? `<table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr><td bgcolor="#062541" style="border-radius:12px"><a href="${escape(button.url)}" style="display:inline-block;padding:14px 20px;mso-padding-alt:0;color:#ffffff;text-decoration:none;font-weight:600;font-size:15px"><!--[if mso]><i style="mso-font-width:150%;mso-text-raise:21pt">&nbsp;</i><![endif]-->${escape(button.label)}<!--[if mso]><i style="mso-font-width:150%">&nbsp;</i><![endif]--></a></td></tr></table>`
    : '';
  return `<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="color-scheme" content="light"><meta name="supported-color-schemes" content="light"><meta name="format-detection" content="date=no,address=no,telephone=no"><!--[if mso]><style>table,td,p,a,li,h1{font-family:Arial,sans-serif !important}</style><![endif]--></head><body style="margin:0;padding:0;background:#f4f7fa;font-family:Inter,Arial,sans-serif;color:#0a1a2b">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#f4f7fa"><tr><td align="center" style="padding:24px 12px">
<!--[if mso]><table role="presentation" width="420" align="center" cellpadding="0" cellspacing="0" border="0"><tr><td><![endif]-->
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:420px;background:#ffffff;border-radius:16px"><tr><td style="padding:24px;font-family:Inter,Arial,sans-serif;color:#0a1a2b">
<p style="margin:0 0 8px;font-size:15px">${escape(title)}</p>
${rows}
${cta}
</td></tr></table>
<!--[if mso]></td></tr></table><![endif]-->
</td></tr></table>
</body></html>`;
}

/** Invitation d'un sponsor à régler son pack en ligne (lien personnel). */
export function sponsorInvitationMail(
  to: string,
  info: {
    club: string;
    tournament: string;
    sponsor: string;
    tier: keyof typeof TIER_NAME;
    totalCents: number;
    url: string;
  },
): MailMessage {
  const pack = packLabel(info.tier);
  const subject = `${info.club} vous propose ${pack} – ${info.tournament}`;
  const text = [
    `${info.club} invite ${info.sponsor} à soutenir « ${info.tournament} » (${pack}).`,
    `Montant\u202f: ${eurosLabel(info.totalCents)}, frais de service compris.`,
    '',
    `Voir le pack et payer en ligne : ${info.url}`,
    '',
    'Le paiement est sécurisé par Stripe et versé au club. Ce lien vous est personnel.',
    '',
    'Tournoi Connect',
  ].join('\n');
  const html = sponsorCard(
    `${info.club} vous invite`,
    [
      pack,
      info.tournament,
      `${eurosLabel(info.totalCents)}, frais de service compris`,
    ],
    { label: 'Voir le pack et payer', url: info.url },
  );
  return { to, subject, text, html };
}

/** Reçu du paiement en ligne d'un pack sponsor (le vendeur est le club). */
export function sponsorReceiptMail(
  to: string,
  info: {
    club: string;
    tournament: string;
    sponsor: string;
    tier: keyof typeof TIER_NAME;
    amountCents: number;
    serviceFeeCents: number;
    date: string;
    url: string;
    /** Lien de la facture du club, émise avec le paiement ; sinon null. */
    invoiceUrl?: string | null;
  },
): MailMessage {
  const pack = `Pack ${TIER_NAME[info.tier]}`;
  const invoiceLine = info.invoiceUrl
    ? `La facture du club pour votre pack : ${info.invoiceUrl}`
    : 'Ce reçu n’est pas une facture : le club vous l’enverra dès qu’elle sera établie.';
  const total = info.amountCents + info.serviceFeeCents;
  const subject = `Reçu : ${pack} du ${info.tournament}`;
  const lines = [
    `${pack} · ${info.tournament}`,
    `Sponsor : ${info.sponsor}`,
    `Vendu par : ${info.club}`,
    `Pack : ${eurosLabel(info.amountCents)}`,
    `Frais de service Tournoi Connect : ${eurosLabel(info.serviceFeeCents)}`,
    `Total payé le ${info.date} : ${eurosLabel(total)}`,
  ];
  const text = [
    'Merci pour votre soutien : votre paiement est bien reçu.',
    '',
    ...lines,
    '',
    `Votre pack sur la page du tournoi : ${info.url}`,
    '',
    invoiceLine,
    '',
    'Tournoi Connect',
  ].join('\n');
  const html = sponsorCard(
    'Paiement reçu, merci !',
    [
      ...lines,
      info.invoiceUrl
        ? 'La facture du club est prête.'
        : 'Ce reçu n’est pas une facture : le club vous l’enverra dès qu’elle sera établie.',
    ],
    info.invoiceUrl
      ? { label: 'Voir la facture', url: info.invoiceUrl }
      : { label: 'Voir le tournoi', url: info.url },
  );
  return { to, subject, text, html };
}

/** Facture du club envoyée au sponsor (émise après coup ou à sa demande). */
export function sponsorInvoiceMail(
  to: string,
  info: {
    club: string;
    tournament: string;
    number: string;
    totalCents: number;
    url: string;
  },
): MailMessage {
  const subject = `Facture ${info.number} : ${info.club}`;
  const lines = [
    `Facture ${info.number}`,
    `Émise par : ${info.club}`,
    `Partenariat : ${info.tournament}`,
    `Montant acquitté : ${eurosLabel(info.totalCents)}`,
  ];
  const text = [
    'Bonjour,',
    '',
    `Voici la facture de ${info.club} pour votre partenariat.`,
    '',
    ...lines,
    '',
    `Consulter, imprimer ou enregistrer en PDF : ${info.url}`,
    '',
    'Tournoi Connect',
  ].join('\n');
  const html = sponsorCard('Votre facture', lines, {
    label: 'Voir la facture',
    url: info.url,
  });
  return { to, subject, text, html };
}

/** Avis au club : un sponsor a payé son pack en ligne. */
export function sponsorPaidClubMail(
  to: string,
  info: {
    sponsor: string;
    tournament: string;
    tier: keyof typeof TIER_NAME;
    amountCents: number;
    url: string;
    /** Numéro de la facture émise avec le paiement, null si elle attend le club. */
    invoiceNumber?: string | null;
  },
): MailMessage {
  const pack = `Pack ${TIER_NAME[info.tier]}`;
  const subject = `${info.sponsor} a payé le ${pack} du ${info.tournament}`;
  const invoiceLine = info.invoiceNumber
    ? `La facture ${info.invoiceNumber} lui a été envoyée.`
    : 'Pour lui envoyer sa facture, complétez l’identité de facturation du club (Paiements), puis « Établir la facture ».';
  const text = [
    `${info.sponsor} a payé en ligne le ${pack} du ${info.tournament} (${eurosLabel(info.amountCents)} pour le club).`,
    'Son logo s’affiche maintenant sur la page du tournoi.',
    invoiceLine,
    '',
    `Vos sponsors : ${info.url}`,
    '',
    'Tournoi Connect',
  ].join('\n');
  const html = sponsorCard(
    'Sponsor payé',
    [
      info.sponsor,
      `${pack} · ${info.tournament}`,
      `${eurosLabel(info.amountCents)} pour le club`,
    ],
    { label: 'Voir mes sponsors', url: info.url },
  );
  return { to, subject, text, html };
}

const REFUND_DELAY =
  'Il apparaît sur votre compte sous 5 à 10 jours selon votre banque.';

/** Gabarit commun des annulations par le club (désistement, tournoi annulé). */
function cancellationMail(
  to: string,
  subject: string,
  info: { heading: string; team: string; tournament: string; lines: string[] },
): MailMessage {
  const text = [...info.lines.flatMap((l) => [l, '']), 'Tournoi Connect'].join(
    '\n',
  );
  const paragraphs = info.lines
    .map(
      (l, i) =>
        `<p style="margin:0 0 12px;font-size:${i === 0 ? 15 : 14}px${i === 0 ? '' : ';color:#4a5a6c'}">${escape(l)}</p>`,
    )
    .join('\n');
  const html = `<!doctype html><html lang="fr"><body style="margin:0;padding:24px;background:#f4f7fa;font-family:Inter,Arial,sans-serif;color:#0a1a2b">
<div style="max-width:420px;margin:0 auto;background:#ffffff;border-radius:16px;padding:24px">
<p style="margin:0 0 8px;font-size:15px">${escape(info.heading)}</p>
<p style="margin:0 0 4px;font-size:22px;font-weight:700;color:#062541">${escape(info.team)}</p>
<p style="margin:0 0 16px;font-size:14px;color:#4a5a6c">${escape(info.tournament)}</p>
${paragraphs}
</div></body></html>`;
  return { to, subject, text, html };
}

/** Équipe désistée par l'organisateur, remboursée ou non. */
export function registrationWithdrawnMail(
  to: string,
  info: { team: string; tournament: string; refund: string | null },
): MailMessage {
  return cancellationMail(
    to,
    `Inscription de ${info.team} annulée au ${info.tournament}`,
    {
      heading: 'Inscription annulée',
      team: info.team,
      tournament: info.tournament,
      lines: [
        `L’organisateur du ${info.tournament} a annulé l’inscription de ${info.team}.`,
        info.refund
          ? `Votre paiement de ${info.refund} vous est intégralement remboursé. ${REFUND_DELAY}`
          : 'Aucun remboursement n’est prévu : pour toute question, répondez à l’organisateur du tournoi.',
      ],
    },
  );
}

/** Tournoi annulé par le club : motif, et remboursement s'il y a eu paiement. */
export function tournamentCancelledMail(
  to: string,
  info: {
    team: string;
    tournament: string;
    date: string;
    reason: string;
    refund: string | null;
  },
): MailMessage {
  return cancellationMail(to, `${info.tournament} est annulé`, {
    heading: 'Tournoi annulé',
    team: info.team,
    tournament: `${info.tournament} · ${info.date}`,
    lines: [
      `Le club organisateur a annulé le ${info.tournament}. Motif : ${info.reason}`,
      info.refund
        ? `Votre paiement de ${info.refund} vous est intégralement remboursé. ${REFUND_DELAY}`
        : 'Vous n’aviez rien payé : aucune démarche n’est nécessaire.',
    ],
  });
}

/**
 * Convocation d'une équipe (48 h avant, envoyée par le club, ou renvoyée
 * après un changement d'horaires) : programme, lieu avec l'itinéraire, et
 * l'agenda en un appui (page de l'app qui choisit l'agenda de l'appareil).
 * Mise en page en tableaux : Outlook (moteur Word) ignore marges et rayons
 * des blocs.
 */
export function convocationMail(
  to: string,
  info: {
    team: string;
    tournament: string;
    date: string;
    venue: string;
    directionsUrl: string;
    /** Matchs de l'équipe (« 9 h 30 · Terrain 1 · contre Les Marmottes »). */
    matches: string[];
    /** Début du tournoi, si aucun match n'est encore programmé. */
    start: string;
    agendaUrl: string;
    /** Jour J : page « Nous sommes arrivés », sans connexion. */
    arrivalUrl: string;
    pageUrl: string;
    /** Page publique du règlement du tournoi. */
    regulationsUrl: string;
    /** Renvoi après un changement d'horaires. */
    update: boolean;
  },
): MailMessage {
  const subject = info.update
    ? `Horaires modifiés : ${info.team} au ${info.tournament}, ${info.date}`
    : `Convocation : ${info.team} au ${info.tournament}, ${info.date}`;
  const intro = info.update
    ? `Les horaires de votre équipe ${info.team} ont changé. Voici le programme à jour.`
    : `Votre équipe ${info.team} est attendue au ${info.tournament}, ${info.date}.`;
  const programme =
    info.matches.length > 0
      ? info.matches
      : [
          `Début du tournoi à ${info.start}. Les horaires des matchs s’ajoutent à votre agenda dès leur publication.`,
        ];
  const text = [
    intro,
    '',
    info.matches.length > 1 ? 'Vos matchs :' : 'Votre programme :',
    ...programme.map((m) => `- ${m}`),
    '',
    `Lieu : ${info.venue}`,
    `Itinéraire : ${info.directionsUrl}`,
    '',
    `Ajouter à mon agenda : ${info.agendaUrl}`,
    `Le jour J, signalez votre arrivée ici : ${info.arrivalUrl}`,
    `Le tournoi en direct : ${info.pageUrl}`,
    `Le règlement du tournoi : ${info.regulationsUrl}`,
    '',
    'Tournoi Connect',
  ].join('\n');
  const rows = programme
    .map(
      (m, i) =>
        `<li style="margin:0 0 6px;${i === 0 ? 'font-weight:700;' : ''}">${escape(m)}</li>`,
    )
    .join('');
  const html = `<!doctype html><html lang="fr"><body style="margin:0;padding:0;background:#f4f7fa;font-family:Inter,Arial,sans-serif;color:#0a1a2b">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#f4f7fa"><tr><td align="center" style="padding:24px 12px">
<table role="presentation" width="420" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:420px;background:#ffffff;border-radius:16px"><tr><td style="padding:24px;font-family:Inter,Arial,sans-serif;color:#0a1a2b">
<p style="margin:0 0 8px;font-size:15px">${info.update ? 'Horaires modifiés' : 'Convocation'}</p>
<p style="margin:0 0 4px;font-size:22px;font-weight:700;color:#062541">${escape(info.team)}</p>
<p style="margin:0 0 16px;font-size:14px;color:#4a5a6c">${escape(info.tournament)} · ${escape(info.date)}</p>
<p style="margin:0 0 12px;font-size:15px">${escape(intro)}</p>
<ul style="margin:0 0 16px 20px;padding:0;font-size:15px">${rows}</ul>
<p style="margin:0 0 20px;font-size:14px">${escape(info.venue)} · <a href="${escape(info.directionsUrl)}" style="color:#062541">Itinéraire</a></p>
<table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr><td bgcolor="#062541" style="border-radius:12px;padding:14px 20px"><a href="${escape(info.agendaUrl)}" style="color:#ffffff;text-decoration:none;font-weight:600;font-size:15px">Ajouter à mon agenda</a></td></tr></table>
<p style="margin:16px 0 0;font-size:14px">Le jour J, <a href="${escape(info.arrivalUrl)}" style="color:#062541;font-weight:600">signalez votre arrivée ici</a> : l’organisateur saura que vous êtes là.</p>
<p style="margin:12px 0 0;font-size:13px;color:#4a5a6c"><a href="${escape(info.pageUrl)}" style="color:#062541">Suivre le tournoi en direct</a> · <a href="${escape(info.regulationsUrl)}" style="color:#062541">Règlement du tournoi</a></p>
</td></tr></table>
</td></tr></table>
</body></html>`;
  return { to, subject, text, html };
}

/**
 * Nouvelle édition d'un tournoi : le responsable d'une équipe inscrite à
 * l'édition précédente inscrit son équipe en un appui. Envoyé une seule fois,
 * quand le club publie l'édition suivante ; chaque email porte son lien de
 * désinscription (et l'en-tête List-Unsubscribe en un clic).
 * Carte de 420 px fixée pour Outlook (moteur Word) par une table fantôme.
 */
export function editionInviteMail(
  to: string,
  info: {
    tournament: string;
    previous: string;
    club: string;
    /** « lundi 8 novembre 2027 » */
    date: string;
    venue: string;
    /** « vendredi 29 octobre 2027 », ou null sans date de clôture. */
    deadline: string | null;
    /** « 60 € par équipe », « Inscription gratuite » */
    fee: string;
    joinUrl: string;
    /** Page de désinscription (lien de l'email). */
    unsubscribeUrl: string;
    /** Désinscription en un clic (POST, RFC 8058). */
    oneClickUrl: string;
  },
): MailMessage {
  const subject = `${info.club} – ${info.tournament}\u202f: inscriptions ouvertes`;
  const intro = `Votre équipe était inscrite à « ${info.previous} ». ${info.club} organise la nouvelle édition et vous invite à y inscrire votre équipe.`;
  const why = `Vous recevez cet email car vous avez inscrit une équipe à « ${info.previous} ». ${info.club} ne vous écrit qu’à la publication d’une nouvelle édition.`;
  const details = [
    `Date\u202f: ${info.date}`,
    `Lieu\u202f: ${info.venue}`,
    ...(info.deadline ? [`Inscriptions jusqu’au ${info.deadline}`] : []),
    info.fee,
  ];
  const text = [
    intro,
    '',
    ...details,
    '',
    `Inscrire mon équipe\u202f: ${info.joinUrl}`,
    '',
    why,
    `Ne plus recevoir les nouvelles éditions de ce club\u202f: ${info.unsubscribeUrl}`,
    '',
    'Tournoi Connect',
  ].join('\n');
  const rows = details
    .map((line) => `<li style="margin:0 0 6px">${escape(line)}</li>`)
    .join('');
  const html = `<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="color-scheme" content="light"><meta name="supported-color-schemes" content="light"><meta name="format-detection" content="date=no,address=no,telephone=no"><!--[if mso]><style>table,td,p,a,li,h1{font-family:Arial,sans-serif !important}</style><![endif]--></head><body style="margin:0;padding:0;background:#f4f7fa;font-family:Inter,Arial,sans-serif;color:#0a1a2b">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#f4f7fa"><tr><td align="center" style="padding:24px 12px">
<!--[if mso]><table role="presentation" width="420" align="center" cellpadding="0" cellspacing="0" border="0"><tr><td><![endif]-->
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:420px;background:#ffffff;border-radius:16px"><tr><td style="padding:24px;font-family:Inter,Arial,sans-serif;color:#0a1a2b">
<p style="margin:0 0 8px;font-size:15px">Nouvelle édition · ${escape(info.club)}</p>
<p style="margin:0 0 16px;font-size:22px;font-weight:700;color:#062541">${escape(info.tournament)}</p>
<p style="margin:0 0 12px;font-size:15px">${escape(intro)}</p>
<ul style="margin:0 0 20px 20px;padding:0;font-size:15px">${rows}</ul>
<table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr><td bgcolor="#062541" style="border-radius:12px"><a href="${escape(info.joinUrl)}" style="display:inline-block;padding:14px 20px;mso-padding-alt:0;color:#ffffff;text-decoration:none;font-weight:600;font-size:15px"><!--[if mso]><i style="mso-font-width:150%;mso-text-raise:21pt">&nbsp;</i><![endif]-->Inscrire mon équipe<!--[if mso]><i style="mso-font-width:150%">&nbsp;</i><![endif]--></a></td></tr></table>
<p style="margin:20px 0 0;font-size:12px;color:#4a5a6c">${escape(why)} <a href="${escape(info.unsubscribeUrl)}" style="color:#4a5a6c">Ne plus recevoir les nouvelles éditions de ce club</a>.</p>
</td></tr></table>
<!--[if mso]></td></tr></table><![endif]-->
</td></tr></table>
</body></html>`;
  return {
    to,
    subject,
    text,
    html,
    headers: {
      'List-Unsubscribe': `<${info.oneClickUrl}>`,
      'List-Unsubscribe-Post': 'List-Unsubscribe=One-Click',
    },
  };
}

/**
 * Partenaire de l'édition précédente : le même pack lui est proposé pour la
 * nouvelle édition, avec son lien de paiement personnel. Envoyé une seule
 * fois, à la publication de l'édition suivante ; désinscription en un clic.
 */
export function sponsorRenewalMail(
  to: string,
  info: {
    club: string;
    previous: string;
    tournament: string;
    sponsor: string;
    tier: keyof typeof TIER_NAME;
    /** Terrain gardé d'une année sur l'autre (« Terrain 1 »), ou null. */
    field: string | null;
    /** « lundi 8 novembre 2027 » */
    date: string;
    venue: string;
    totalCents: number;
    url: string;
    unsubscribeUrl: string;
    oneClickUrl: string;
  },
): MailMessage {
  const pack = packLabel(info.tier) + (info.field ? ` (${info.field})` : '');
  const amount = eurosLabel(info.totalCents);
  const subject = `${info.club} – ${info.tournament}\u202f: renouveler votre ${packLabel(info.tier)}\u202f?`;
  const intro = `Merci d’avoir soutenu « ${info.previous} ». ${info.club} organise la nouvelle édition et propose à ${info.sponsor} de renouveler son partenariat.`;
  const why = `Vous recevez cet email car ${info.sponsor} était partenaire de « ${info.previous} ». ${info.club} ne vous écrit qu’à la publication d’une nouvelle édition et pour le bilan de votre partenariat.`;
  const details = [
    `${pack}, comme l’an dernier`,
    `${info.date} · ${info.venue}`,
    `Montant\u202f: ${amount}, frais de service compris`,
  ];
  const text = [
    intro,
    '',
    ...details,
    '',
    `Renouveler et payer en ligne\u202f: ${info.url}`,
    '',
    'Le paiement est sécurisé par Stripe et versé au club. Ce lien vous est personnel ; sans réponse, rien ne vous est demandé.',
    '',
    why,
    `Ne plus être sollicité par ce club\u202f: ${info.unsubscribeUrl}`,
    '',
    'Tournoi Connect',
  ].join('\n');
  const rows = details
    .map((line) => `<li style="margin:0 0 6px">${escape(line)}</li>`)
    .join('');
  const html = `<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="color-scheme" content="light"><meta name="supported-color-schemes" content="light"><meta name="format-detection" content="date=no,address=no,telephone=no"><!--[if mso]><style>table,td,p,a,li,h1{font-family:Arial,sans-serif !important}</style><![endif]--></head><body style="margin:0;padding:0;background:#f4f7fa;font-family:Inter,Arial,sans-serif;color:#0a1a2b">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#f4f7fa"><tr><td align="center" style="padding:24px 12px">
<!--[if mso]><table role="presentation" width="420" align="center" cellpadding="0" cellspacing="0" border="0"><tr><td><![endif]-->
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:420px;background:#ffffff;border-radius:16px"><tr><td style="padding:24px;font-family:Inter,Arial,sans-serif;color:#0a1a2b">
<p style="margin:0 0 8px;font-size:15px">Nouvelle édition · ${escape(info.club)}</p>
<p style="margin:0 0 16px;font-size:22px;font-weight:700;color:#062541">${escape(info.tournament)}</p>
<p style="margin:0 0 12px;font-size:15px">${escape(intro)}</p>
<ul style="margin:0 0 20px 20px;padding:0;font-size:15px">${rows}</ul>
<table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr><td bgcolor="#062541" style="border-radius:12px"><a href="${escape(info.url)}" style="display:inline-block;padding:14px 20px;mso-padding-alt:0;color:#ffffff;text-decoration:none;font-weight:600;font-size:15px"><!--[if mso]><i style="mso-font-width:150%;mso-text-raise:21pt">&nbsp;</i><![endif]-->Renouveler et payer<!--[if mso]><i style="mso-font-width:150%">&nbsp;</i><![endif]--></a></td></tr></table>
<p style="margin:16px 0 0;font-size:13px;color:#4a5a6c">Paiement sécurisé par Stripe, versé au club. Sans réponse, rien ne vous est demandé.</p>
<p style="margin:16px 0 0;font-size:12px;color:#4a5a6c">${escape(why)} <a href="${escape(info.unsubscribeUrl)}" style="color:#4a5a6c">Ne plus être sollicité par ce club</a>.</p>
</td></tr></table>
<!--[if mso]></td></tr></table><![endif]-->
</td></tr></table>
</body></html>`;
  return {
    to,
    subject,
    text,
    html,
    headers: {
      'List-Unsubscribe': `<${info.oneClickUrl}>`,
      'List-Unsubscribe-Post': 'List-Unsubscribe=One-Click',
    },
  };
}

const PLACEMENT_NAME = {
  BANNER_EXCLUSIVE: 'Bannière principale',
  BANNER_ROTATION: 'Bandeau des partenaires',
  FIELD_LOGO: 'Logo du terrain (pages des matchs, écran du stade)',
  FEED_CARD: 'Fil d’actualité',
} as const;

const COUNT = new Intl.NumberFormat('fr-FR');
const PLURAL = new Intl.PluralRules('fr-FR');
/** « 207 affichages », « 1 affichage », « 0 affichage » (règles du français). */
const counted = (n: number, one: string, many: string) =>
  `${COUNT.format(n)}\u00a0${PLURAL.select(n) === 'one' ? one : many}`;

/**
 * Bilan d'un partenariat, le lendemain du tournoi : affichages et clics, par
 * emplacement, et le lien de la page de bilan. Envoyé une seule fois ;
 * désinscription en un clic (les mêmes que les invitations du club).
 */
export function sponsorReportMail(
  to: string,
  info: {
    club: string;
    sponsor: string;
    tier: keyof typeof TIER_NAME;
    field: string | null;
    tournament: { name: string };
    /** « lundi 9 novembre 2026 » */
    date: string;
    impressions: number;
    clicks: number;
    placements: readonly {
      placement: keyof typeof PLACEMENT_NAME;
      impressions: number;
      clicks: number;
    }[];
    teams: number;
    matches: number;
    reportUrl: string;
    unsubscribeUrl: string;
    oneClickUrl: string;
  },
): MailMessage {
  // « votre pack Or », « votre partenariat (sponsor de terrain, Terrain 2) »
  const pack =
    info.tier === 'FIELD'
      ? `partenariat (sponsor de terrain${info.field ? `, ${info.field}` : ''})`
      : `pack ${TIER_NAME[info.tier]}`;
  const subject = `${info.club} – merci\u202f! Votre partenariat pour «\u00a0${info.tournament.name}\u00a0» en chiffres`;
  const measured = info.impressions > 0;
  const intro = measured
    ? `Merci d’avoir soutenu «\u00a0${info.tournament.name}\u00a0» (${info.date}). Voici ce que votre ${pack} vous a apporté.`
    : info.tier === 'FIELD'
      ? `Merci d’avoir soutenu «\u00a0${info.tournament.name}\u00a0» (${info.date}). Votre logo était au bord du terrain ; l’application n’a pas mesuré d’affichage en ligne cette fois.`
      : `Merci d’avoir soutenu «\u00a0${info.tournament.name}\u00a0» (${info.date}). L’application n’a pas mesuré d’affichage de votre ${pack} cette fois.`;
  const headline = `${counted(info.impressions, 'affichage', 'affichages')} · ${counted(info.clicks, 'clic', 'clics')}`;
  const lines = info.placements.map(
    (p) =>
      `${PLACEMENT_NAME[p.placement]}\u202f: ${counted(p.impressions, 'affichage', 'affichages')}, ${counted(p.clicks, 'clic', 'clics')}`,
  );
  // Ce qui est mesuré, dit simplement.
  const method =
    'Un affichage = votre logo visible au moins 1 seconde dans l’application, sur un téléphone, un ordinateur ou l’écran du stade, compté une fois par visite. Un clic = une ouverture de votre site depuis l’application.';
  const scale =
    info.matches > 0
      ? `${counted(info.teams, 'équipe', 'équipes')}, ${counted(info.matches, 'match joué', 'matchs joués')}.`
      : `${counted(info.teams, 'équipe', 'équipes')}.`;
  const why = `Vous recevez cet email car ${info.sponsor} était partenaire de «\u00a0${info.tournament.name}\u00a0».`;
  const text = [
    intro,
    '',
    ...(measured ? [headline, ...lines.map((l) => `- ${l}`), method, ''] : []),
    scale,
    '',
    `Votre bilan détaillé\u202f: ${info.reportUrl}`,
    '',
    why,
    `Ne plus être sollicité par ce club\u202f: ${info.unsubscribeUrl}`,
    '',
    'Tournoi Connect',
  ].join('\n');
  const rows = lines
    .map((line) => `<li style="margin:0 0 6px">${escape(line)}</li>`)
    .join('');
  const html = `<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="color-scheme" content="light"><meta name="supported-color-schemes" content="light"><meta name="format-detection" content="date=no,address=no,telephone=no"><!--[if mso]><style>table,td,p,a,li,h1{font-family:Arial,sans-serif !important}</style><![endif]--></head><body style="margin:0;padding:0;background:#f4f7fa;font-family:Inter,Arial,sans-serif;color:#0a1a2b">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#f4f7fa"><tr><td align="center" style="padding:24px 12px">
<!--[if mso]><table role="presentation" width="420" align="center" cellpadding="0" cellspacing="0" border="0"><tr><td><![endif]-->
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:420px;background:#ffffff;border-radius:16px"><tr><td style="padding:24px;font-family:Inter,Arial,sans-serif;color:#0a1a2b">
<p style="margin:0 0 8px;font-size:15px">Bilan du partenariat · ${escape(info.club)}</p>
<h1 style="margin:0 0 16px;font-size:22px;line-height:1.25;font-weight:700;color:#062541">${escape(info.tournament.name)}</h1>
<p style="margin:0 0 12px;font-size:15px">${escape(intro)}</p>
${
  measured
    ? `<p style="margin:0 0 8px;font-size:20px;font-weight:700">${escape(headline)}</p>
<ul style="margin:0 0 12px 20px;padding:0;font-size:15px">${rows}</ul>
<p style="margin:0 0 12px;font-size:12px;color:#4a5a6c">${escape(method)}</p>`
    : ''
}
<p style="margin:0 0 20px;font-size:14px;color:#4a5a6c">${escape(scale)}</p>
<table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr><td bgcolor="#062541" style="border-radius:12px"><a href="${escape(info.reportUrl)}" style="display:inline-block;padding:14px 20px;mso-padding-alt:0;color:#ffffff;text-decoration:none;font-weight:600;font-size:15px"><!--[if mso]><i style="mso-font-width:150%;mso-text-raise:21pt">&nbsp;</i><![endif]-->Voir mon bilan<!--[if mso]><i style="mso-font-width:150%">&nbsp;</i><![endif]--></a></td></tr></table>
<p style="margin:20px 0 0;font-size:12px;color:#4a5a6c">${escape(why)} <a href="${escape(info.unsubscribeUrl)}" style="color:#4a5a6c">Ne plus être sollicité par ce club</a>.</p>
</td></tr></table>
<!--[if mso]></td></tr></table><![endif]-->
</td></tr></table>
</body></html>`;
  return {
    to,
    subject,
    text,
    html,
    headers: {
      'List-Unsubscribe': `<${info.oneClickUrl}>`,
      'List-Unsubscribe-Post': 'List-Unsubscribe=One-Click',
    },
  };
}

/** Un match du récapitulatif d'une équipe. */
export interface RecapMatch {
  /** « Poule A », « Quart de finale », « Ronde 2 » */
  stage: string;
  opponent: string;
  scored: number;
  conceded: number;
  /** Victoire, nul ou défaite (tirs au but et forfaits compris). */
  result: 'W' | 'D' | 'L';
  forfeit: boolean;
  /** Égalité départagée aux tirs au but. */
  shootout: boolean;
}

const PLACE_WORD = { 2: '2e', 3: '3e' } as const;

/** Ce que l'on marque selon le sport : buts, points ou sets. */
const SCORE_WORDS: Record<string, readonly [string, string, string, string]> = {
  football: ['but marqué', 'buts marqués', 'encaissé', 'encaissés'],
  handball: ['but marqué', 'buts marqués', 'encaissé', 'encaissés'],
  basketball: ['point marqué', 'points marqués', 'encaissé', 'encaissés'],
  rugby: ['point marqué', 'points marqués', 'encaissé', 'encaissés'],
  volleyball: ['set gagné', 'sets gagnés', 'perdu', 'perdus'],
};

/** « victoire », « défaite aux tirs au but », « victoire par forfait »… */
function outcome(m: RecapMatch): string {
  const word =
    m.result === 'W' ? 'victoire' : m.result === 'L' ? 'défaite' : 'nul';
  return m.forfeit
    ? `${word} par forfait`
    : m.shootout
      ? `${word} aux tirs au but`
      : word;
}

/**
 * Récapitulatif d'une équipe, le lendemain du tournoi : sa place si elle est
 * sur le podium, son bilan et ses matchs, le podium, et les liens du
 * palmarès et des photos. Envoyé au nom du club, désinscription en un clic.
 */
export function teamRecapMail(
  to: string,
  info: {
    club: string;
    tournament: string;
    date: string;
    sport: string;
    team: string;
    place: 1 | 2 | 3 | null;
    podium: { first: string; second: string | null; third: string[] } | null;
    matches: RecapMatch[];
    photos: number;
    palmaresUrl: string;
    photosUrl: string;
    unsubscribeUrl: string;
    oneClickUrl: string;
  },
): MailMessage {
  const quoted = `« ${info.tournament} »`;
  const subject = info.place
    ? info.place === 1
      ? `${info.team} remporte ${quoted} !`
      : `${info.team} termine ${PLACE_WORD[info.place]} de ${quoted} !`
    : `${info.team} à ${quoted} : vos résultats`;
  const overline = `${info.tournament} · ${info.date}`;
  // Le nom de l'équipe est le titre : la place seule, juste dessous.
  const headline = info.place
    ? info.place === 1
      ? 'Vainqueur du tournoi !'
      : `${PLACE_WORD[info.place]} place !`
    : null;
  const intro = `Merci d’avoir participé à ${quoted}, organisé par ${info.club}.`;
  const [scoredOne, scoredMany, concededOne, concededMany] =
    SCORE_WORDS[info.sport] ?? SCORE_WORDS['football']!;
  const won = info.matches.filter((m) => m.result === 'W').length;
  const drawn = info.matches.filter((m) => m.result === 'D').length;
  const lost = info.matches.filter((m) => m.result === 'L').length;
  // Un forfait ne compte pas dans les buts (score d'office).
  const played = info.matches.filter((m) => !m.forfeit);
  const scored = played.reduce((sum, m) => sum + m.scored, 0);
  const conceded = played.reduce((sum, m) => sum + m.conceded, 0);
  const record = info.matches.length
    ? [
        counted(won, 'victoire', 'victoires'),
        ...(drawn ? [counted(drawn, 'nul', 'nuls')] : []),
        counted(lost, 'défaite', 'défaites'),
      ].join(', ') +
      ` · ${counted(scored, scoredOne, scoredMany)}, ${counted(conceded, concededOne, concededMany)}`
    : null;
  // Le résultat d'abord : « Poule A — victoire 2-1 contre FC Cluses ».
  const lines = info.matches.map(
    (m) =>
      `${m.stage} — ${outcome(m)} ${m.scored}-${m.conceded} contre ${m.opponent}`,
  );
  const podium = info.podium
    ? [
        { line: `1. ${info.podium.first}`, own: info.place === 1 },
        ...(info.podium.second
          ? [{ line: `2. ${info.podium.second}`, own: info.place === 2 }]
          : []),
        // Ex aequo : une ligne par équipe.
        ...info.podium.third.map((team) => ({
          line: `3. ${team}`,
          own: info.place === 3 && team === info.team,
        })),
      ]
    : [];
  const photos =
    info.photos > 0
      ? `${counted(info.photos, 'photo', 'photos')} du tournoi à revoir et à partager`
      : null;
  const signature = `${info.club} via Tournoi Connect`;
  const why = `Vous recevez cet email car vous avez inscrit l’équipe ${info.team} à ${quoted}. Le club vous préviendra de sa prochaine édition.`;
  const text = [
    overline,
    info.team,
    ...(headline ? [headline] : []),
    '',
    intro,
    '',
    ...(record ? [record, ...lines.map((l) => `- ${l}`), ''] : []),
    ...(podium.length ? ['Podium :', ...podium.map((p) => p.line), ''] : []),
    `Palmarès : ${info.palmaresUrl}`,
    ...(photos ? [`${photos} : ${info.photosUrl}`] : []),
    '',
    signature,
    '',
    why,
    `Ne plus être sollicité par ce club : ${info.unsubscribeUrl}`,
  ].join('\n');
  const list = (items: string[]) =>
    `<ul style="margin:0 0 16px 20px;padding:0;font-size:15px">${items
      .map((line) => `<li style="margin:0 0 6px">${escape(line)}</li>`)
      .join('')}</ul>`;
  const html = `<!doctype html><html lang="fr"><head><meta charset="utf-8"><title>${escape(subject)}</title><meta name="color-scheme" content="light"><meta name="supported-color-schemes" content="light"><meta name="format-detection" content="date=no,address=no,telephone=no"><!--[if mso]><style>table,td,p,a,li,h1{font-family:Arial,sans-serif !important}</style><![endif]--></head><body style="margin:0;padding:0;background:#f4f7fa;font-family:Inter,Arial,sans-serif;color:#0a1a2b">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#f4f7fa"><tr><td align="center" style="padding:24px 12px">
<!--[if mso]><table role="presentation" width="420" align="center" cellpadding="0" cellspacing="0" border="0"><tr><td><![endif]-->
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:420px;background:#ffffff;border-radius:16px"><tr><td style="padding:20px;font-family:Inter,Arial,sans-serif;color:#0a1a2b;overflow-wrap:anywhere;word-break:break-word">
<p style="margin:0 0 8px;font-size:14px;color:#4a5a6c">${escape(overline)}</p>
<h1 style="margin:0 0 ${headline ? '4' : '16'}px;font-size:22px;line-height:1.25;font-weight:700;color:#062541">${escape(info.team)}</h1>
${headline ? `<p style="margin:0 0 16px;font-size:20px;font-weight:700;color:#187a00">${escape(headline)}</p>` : ''}
<p style="margin:0 0 16px;font-size:15px">${escape(intro)}</p>
${record ? `<p style="margin:0 0 8px;font-size:15px;font-weight:600">${escape(record)}</p>${list(lines)}` : ''}
${
  podium.length
    ? `<p style="margin:0 0 8px;font-size:15px;font-weight:600">Podium</p>${podium
        .map(
          (p) =>
            `<p style="margin:0 0 6px;font-size:15px${p.own ? ';font-weight:700' : ''}">${escape(p.line)}</p>`,
        )
        .join(
          '',
        )}<div style="height:10px;line-height:10px;font-size:10px">&nbsp;</div>`
    : ''
}
<table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr><td bgcolor="#062541" style="border-radius:12px"><a href="${escape(info.palmaresUrl)}" style="display:inline-block;padding:14px 20px;mso-padding-alt:0;color:#ffffff;text-decoration:none;font-weight:600;font-size:15px"><!--[if mso]><i style="mso-font-width:150%;mso-text-raise:21pt">&nbsp;</i><![endif]-->Voir le palmarès<!--[if mso]><i style="mso-font-width:150%">&nbsp;</i><![endif]--></a></td></tr></table>
${photos ? `<p style="margin:16px 0 0;font-size:15px"><a href="${escape(info.photosUrl)}" style="color:#062541;font-weight:600;text-decoration:underline">${escape(photos)}</a></p>` : ''}
<p style="margin:20px 0 0;font-size:14px">${escape(signature)}</p>
<p style="margin:12px 0 0;font-size:12px;color:#4a5a6c">${escape(why)} <a href="${escape(info.unsubscribeUrl)}" style="color:#4a5a6c">Ne plus être sollicité par ce club</a>.</p>
</td></tr></table>
<!--[if mso]></td></tr></table><![endif]-->
</td></tr></table>
</body></html>`;
  return {
    to,
    subject,
    text,
    html,
    headers: {
      'List-Unsubscribe': `<${info.oneClickUrl}>`,
      'List-Unsubscribe-Post': 'List-Unsubscribe=One-Click',
    },
  };
}
