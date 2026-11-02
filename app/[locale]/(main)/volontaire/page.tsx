"use client"

import React, { useRef, useState } from 'react'
import { ArrowRight, Upload } from 'lucide-react'
import MaxWidthWrapper from '@/components/custom/max-width-wrapper'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useTranslations } from 'next-intl'

const ApplyForm = () => {
    const t = useTranslations('ApplyForm')
    const fileInputRef = useRef<HTMLInputElement>(null)
    const [fileName, setFileName] = useState<string | null>(null)

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        const formData = new FormData(e.currentTarget)
        // TODO: envoyer formData à l'API
    }

    return (
        <div className='relative min-h-dvh w-full overflow-hidden'>
            <div
                className='absolute inset-0 bg-cover bg-center'
                style={{ backgroundImage: "url('/images/communaute.jpg')" }}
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
                                placeholder={t('namePlaceholder')}
                                required
                                className='h-11 rounded-md border-border bg-white text-sm shadow-none focus-visible:ring-1 focus-visible:ring-primary'
                            />
                            <Input
                                name='prenom'
                                type='text'
                                placeholder={t('firstNamePlaceholder')}
                                required
                                className='h-11 rounded-md border-border bg-white text-sm shadow-none focus-visible:ring-1 focus-visible:ring-primary'
                            />
                        </div>

                        <Input
                            name='email'
                            type='email'
                            placeholder={t('emailPlaceholder')}
                            required
                            className='h-11 rounded-md border-border bg-white text-sm shadow-none focus-visible:ring-1 focus-visible:ring-primary'
                        />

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

                        <Button type='submit' variant='fill' className='h-11 w-full rounded-md'>
                            {t('submitButton')}
                            <ArrowRight className='ml-2 h-4 w-4' />
                        </Button>
                    </form>
                </div>
            </MaxWidthWrapper>
        </div>
    )
}

export default ApplyForm