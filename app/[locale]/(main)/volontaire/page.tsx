"use client"

import React, { useRef, useState } from 'react'
import { ArrowRight, Loader2, Upload } from 'lucide-react'
import MaxWidthWrapper from '@/components/custom/max-width-wrapper'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useTranslations } from 'next-intl'

const MAX_SIZE = 5 * 1024 * 1024

type Status = 'idle' | 'loading' | 'success' | 'error' | 'rate_limited' | 'invalid_file'

const ApplyForm = () => {
    const t = useTranslations('ApplyForm')
    const fileInputRef = useRef<HTMLInputElement>(null)
    const startedAt = useRef(Date.now())
    const [fileName, setFileName] = useState<string | null>(null)
    const [status, setStatus] = useState<Status>('idle')

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        if (status === 'loading') return

        const form = e.currentTarget
        const formData = new FormData(form)

        const file = formData.get('cv')
        if (!(file instanceof File) || file.size > MAX_SIZE) {
            setStatus('invalid_file')
            return
        }

        formData.set('ts', String(startedAt.current))
        setStatus('loading')

        try {
            const res = await fetch('/api/apply', { method: 'POST', body: formData })
            if (res.ok) {
                form.reset()
                setFileName(null)
                startedAt.current = Date.now()
                setStatus('success')
            } else if (res.status === 429) {
                setStatus('rate_limited')
            } else if (res.status === 400) {
                setStatus('invalid_file')
            } else {
                setStatus('error')
            }
        } catch {
            setStatus('error')
        }
    }

    const messages: Record<Exclude<Status, 'idle' | 'loading'>, string> = {
        success: t('successMessage'),
        error: t('errorMessage'),
        rate_limited: t('rateLimitMessage'),
        invalid_file: t('invalidFileMessage'),
    }

    return (
        <div className='relative min-h-dvh w-full overflow-hidden'>
            <div
                className='absolute inset-0 bg-cover bg-center'
                style={{ backgroundImage: "url('/images/communaute.webp')" }}
            />
            <div className='absolute inset-0 bg-primary/50' />

            <MaxWidthWrapper>
                <div className='relative flex min-h-dvh items-center justify-center py-20'>
                    <form
                        onSubmit={handleSubmit}
                        className='flex w-full max-w-lg flex-col gap-6 rounded-lg bg-cream p-8 md:p-10'
                    >
                        <div className='flex flex-col gap-2'>
                            <h5 className='text-goldd font-semibold font-brown-rosemary'>{t('tag')}</h5>
                            <h3 className='text-neutral-700'>{t('title')}</h3>
                        </div>

                        <div className='grid grid-cols-1 gap-4 sm:grid-cols-2'>
                            <Input
                                name='nom'
                                type='text'
                                maxLength={100}
                                placeholder={t('namePlaceholder')}
                                required
                                className='h-11 rounded-md border-border bg-white text-sm shadow-none focus-visible:ring-1 focus-visible:ring-primary'
                            />
                            <Input
                                name='prenom'
                                type='text'
                                maxLength={100}
                                placeholder={t('firstNamePlaceholder')}
                                required
                                className='h-11 rounded-md border-border bg-white text-sm shadow-none focus-visible:ring-1 focus-visible:ring-primary'
                            />
                        </div>

                        <Input
                            name='email'
                            type='email'
                            maxLength={200}
                            placeholder={t('emailPlaceholder')}
                            required
                            className='h-11 rounded-md border-border bg-white text-sm shadow-none focus-visible:ring-1 focus-visible:ring-primary'
                        />

                        {/* Honeypot : invisible pour les humains */}
                        <div aria-hidden='true' className='absolute -left-[9999px] h-0 w-0 overflow-hidden'>
                            <input name='website' type='text' tabIndex={-1} autoComplete='off' />
                        </div>

                        <div>
                            <input
                                ref={fileInputRef}
                                name='cv'
                                type='file'
                                accept='.pdf,.doc,.docx'
                                required
                                className='hidden'
                                onChange={(e) => setFileName(e.target.files?.[0]?.name ?? null)}
                            />
                            <Button
                                type='button'
                                variant='outline'
                                className='h-11 rounded-md w-full justify-center gap-2 bg-white text-primary'
                                onClick={() => fileInputRef.current?.click()}
                            >
                                <Upload size={16} />
                                <span className='truncate'>{fileName ?? t('uploadButton')}</span>
                            </Button>
                        </div>

                        {status !== 'idle' && status !== 'loading' && (
                            <p
                                role='status'
                                className={`text-sm ${status === 'success' ? 'text-green-700' : 'text-red-600'}`}
                            >
                                {messages[status]}
                            </p>
                        )}

                        <Button
                            type='submit'
                            variant='fill'
                            disabled={status === 'loading'}
                            className='h-11 w-full rounded-md'
                        >
                            {status === 'loading' ? (
                                <Loader2 className='h-4 w-4 animate-spin' />
                            ) : (
                                <>
                                    {t('submitButton')}
                                    <ArrowRight className='ml-2 h-4 w-4' />
                                </>
                            )}
                        </Button>
                    </form>
                </div>
            </MaxWidthWrapper>
        </div>
    )
}

export default ApplyForm