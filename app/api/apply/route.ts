import { NextResponse } from 'next/server'
import nodemailer from 'nodemailer'
import { z } from 'zod'

export const runtime = 'nodejs'

const MAX_SIZE = 5 * 1024 * 1024
const MIN_FILL_TIME_MS = 3000
const RATE_LIMIT = 5
const RATE_WINDOW_MS = 60 * 60 * 1000

const hits = new Map<string, number[]>()

const schema = z.object({
    nom: z.string().trim().min(1).max(100),
    prenom: z.string().trim().min(1).max(100),
    email: z.string().trim().email().max(200),
})

const startsWith = (buf: Buffer, bytes: number[]) => bytes.every((b, i) => buf[i] === b)

const isValidFile = (name: string, buf: Buffer) => {
    const ext = name.split('.').pop()?.toLowerCase()
    if (ext === 'pdf') return startsWith(buf, [0x25, 0x50, 0x44, 0x46])
    if (ext === 'docx') return startsWith(buf, [0x50, 0x4b, 0x03, 0x04])
    if (ext === 'doc') return startsWith(buf, [0xd0, 0xcf, 0x11, 0xe0])
    return false
}

const escapeHtml = (s: string) =>
    s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

const clean = (s: string) => s.replace(/[\r\n]+/g, ' ').trim()

const getIp = (req: Request) =>
    req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'unknown'

const isRateLimited = (ip: string) => {
    const now = Date.now()
    const recent = (hits.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS)
    if (recent.length >= RATE_LIMIT) {
        hits.set(ip, recent)
        return true
    }
    recent.push(now)
    hits.set(ip, recent)
    return false
}

const isSameOrigin = (req: Request) => {
    const origin = req.headers.get('origin')
    const host = req.headers.get('host')
    if (!origin || !host) return false
    try {
        return new URL(origin).host === host
    } catch {
        return false
    }
}

export async function POST(req: Request) {
    if (!isSameOrigin(req)) {
        return NextResponse.json({ error: 'forbidden' }, { status: 403 })
    }

    if (isRateLimited(getIp(req))) {
        return NextResponse.json({ error: 'rate_limited' }, { status: 429 })
    }

    let formData: FormData
    try {
        formData = await req.formData()
    } catch {
        return NextResponse.json({ error: 'invalid' }, { status: 400 })
    }

    // Honeypot et temps de remplissage : faux succès pour ne rien révéler aux bots
    const honeypot = formData.get('website')
    const startedAt = Number(formData.get('ts'))
    if (
        (typeof honeypot === 'string' && honeypot.length > 0) ||
        !startedAt ||
        Date.now() - startedAt < MIN_FILL_TIME_MS
    ) {
        return NextResponse.json({ ok: true })
    }

    const parsed = schema.safeParse({
        nom: formData.get('nom'),
        prenom: formData.get('prenom'),
        email: formData.get('email'),
    })
    if (!parsed.success) {
        return NextResponse.json({ error: 'invalid' }, { status: 400 })
    }

    const file = formData.get('cv')
    if (!(file instanceof File) || file.size === 0 || file.size > MAX_SIZE) {
        return NextResponse.json({ error: 'invalid_file' }, { status: 400 })
    }

    const buffer = Buffer.from(await file.arrayBuffer())
    if (!isValidFile(file.name, buffer)) {
        return NextResponse.json({ error: 'invalid_file' }, { status: 400 })
    }

    const { nom, prenom, email } = parsed.data
    const safeFilename = file.name.replace(/[^a-zA-Z0-9._]/g, '_').slice(0, 100)

    try {
        const transporter = nodemailer.createTransport({
            host: process.env.SMTP_HOST,
            port: Number(process.env.SMTP_PORT ?? 587),
            secure: Number(process.env.SMTP_PORT) === 465,
            auth: {
                user: process.env.SMTP_USER,
                pass: process.env.SMTP_PASS,
            },
        })

        await transporter.sendMail({
            from: process.env.MAIL_FROM,
            to: process.env.MAIL_TO,
            replyTo: email,
            subject: clean(`Nouvelle candidature : ${prenom} ${nom}`),
            text: `Nom : ${nom}\nPrénom : ${prenom}\nEmail : ${email}`,
            html: `<p><strong>Nom :</strong> ${escapeHtml(nom)}</p>
<p><strong>Prénom :</strong> ${escapeHtml(prenom)}</p>
<p><strong>Email :</strong> ${escapeHtml(email)}</p>`,
            attachments: [{ filename: safeFilename, content: buffer }],
        })
    } catch (err) {
        console.error('apply mail error', err)
        return NextResponse.json({ error: 'server' }, { status: 500 })
    }

    return NextResponse.json({ ok: true })
}