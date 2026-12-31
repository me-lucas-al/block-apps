import { lightColors } from '@block-apps/design'
import type { AuthEmailTexts } from './authEmailTexts'

type CodeEmail = {
  readonly texts: AuthEmailTexts
  readonly codeParameter: string
  readonly logoUrl: string
}

const FONT = 'font-family:Figtree,Arial,Helvetica,sans-serif'
const TABLE = 'role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:separate'
const { canvas, surface, ink, mutedInk, primary } = lightColors

function renderBrandRow(logoUrl: string): string {
  return `<tr><td style="padding:32px 36px 0"><table role="presentation" cellpadding="0" cellspacing="0"><tr>
<td><img src="${logoUrl}" width="32" height="32" alt="" style="display:block;border:0"></td>
<td style="padding-left:11px;font-size:19px;font-weight:bold;color:${primary}">Block Apps</td>
</tr></table></td></tr>`
}

function renderCodeRow(codeParameter: string): string {
  return `<tr><td style="padding:22px 36px 0"><table ${TABLE}"><tr>
<td align="center" bgcolor="${canvas}" style="padding:28px 16px;border-radius:20px;color:${ink};font-size:44px;line-height:1;font-weight:bold;letter-spacing:8px">${codeParameter}</td>
</tr></table></td></tr>`
}

export function renderCodeEmail({ texts, codeParameter, logoUrl }: CodeEmail): string {
  return `<!doctype html>
<html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"></head>
<body style="margin:0;padding:32px 20px;background:${canvas};${FONT}">
<table align="center" ${TABLE};max-width:560px;margin:0 auto;background:${surface};border-radius:28px;color:${ink};${FONT}">
${renderBrandRow(logoUrl)}
<tr><td style="padding:30px 36px 0"><h1 style="margin:0;font-size:30px;line-height:1.15">${texts.heading}</h1>
<p style="margin:12px 0 0;font-size:17px;line-height:1.5">${texts.introduction}</p></td></tr>
${renderCodeRow(codeParameter)}
<tr><td style="padding:22px 36px 30px;font-size:16px;line-height:1.5"><p style="margin:0">${texts.validity}</p>
<p style="margin:14px 0 0;color:${mutedInk}">${texts.ignoreNote}</p></td></tr>
</table>
<p style="max-width:560px;margin:18px auto 0;text-align:center;font-size:14px;line-height:1.5;color:${mutedInk}">Mensagem automática do Block Apps.</p>
</body></html>`
}
